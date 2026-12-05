"""
Two-session empirical concurrency verification script for PostgreSQL 17.12.
Verifies Scenario A (Affiliation First) and Scenario B (Deceased First + Reactivation).
Proves genuine PostgreSQL lock blocking via pg_blocking_pids() and pg_stat_activity.
Explicitly enforces READ COMMITTED isolation on both independent test connections.
File: tests/test_m1_concurrency.py
"""
import psycopg2
import threading
import time
import sys
import os

def poll_for_lock_wait(mon_conn, blocked_pid, blocker_pid, timeout=5.0, interval=0.05):
    """
    Poll pg_stat_activity and pg_blocking_pids until the target process is
    genuinely blocked on a lock held by blocker_pid.
    Fails if the wait is not observed before the timeout.
    """
    start = time.time()
    while time.time() - start < timeout:
        with mon_conn.cursor() as cur:
            cur.execute(
                """
                SELECT pid, wait_event_type, wait_event, pg_blocking_pids(pid)
                FROM pg_stat_activity
                WHERE pid = %s
                """,
                (blocked_pid,)
            )
            row = cur.fetchone()
            if row:
                pid, wait_event_type, wait_event, blocking_pids = row
                if wait_event_type == "Lock" and blocker_pid in blocking_pids:
                    return {
                        "pid": pid,
                        "wait_event_type": wait_event_type,
                        "wait_event": wait_event,
                        "blocking_pids": blocking_pids
                    }
        time.sleep(interval)
    raise AssertionError(
        f"PID {blocked_pid} did not enter wait_event_type='Lock' with blocking PID {blocker_pid} within {timeout}s timeout"
    )

def safe_cancel_and_join(thread, conn, pid, mon_conn, timeout=5.0):
    """
    Release a waiting worker using supported PostgreSQL cancellation
    (client cancel, then pg_cancel_backend, then pg_terminate_backend)
    and join it before any connection is closed.
    Returns True if the worker has stopped.
    """
    if thread is None or not thread.is_alive():
        return True
    try:
        conn.cancel()
    except Exception as e:
        print(f"Warning: client-side cancel failed: {e}")
    thread.join(timeout=timeout)
    if thread.is_alive() and mon_conn is not None and not mon_conn.closed:
        try:
            with mon_conn.cursor() as cur:
                cur.execute("SELECT pg_cancel_backend(%s)", (pid,))
        except Exception as e:
            print(f"Warning: pg_cancel_backend failed: {e}")
        thread.join(timeout=timeout)
    if thread.is_alive() and mon_conn is not None and not mon_conn.closed:
        try:
            with mon_conn.cursor() as cur:
                cur.execute("SELECT pg_terminate_backend(%s)", (pid,))
        except Exception as e:
            print(f"Warning: pg_terminate_backend failed: {e}")
        thread.join(timeout=timeout)
    return not thread.is_alive()

def run_concurrency_tests(db_url):
    print("--- STARTING EMPIRICAL TWO-SESSION CONCURRENCY VERIFICATION ---")

    # Connect with distinct application_name values
    conn1 = psycopg2.connect(db_url, application_name="m1_concurrency_s1")
    conn2 = psycopg2.connect(db_url, application_name="m1_concurrency_s2")
    mon_conn = psycopg2.connect(db_url, application_name="m1_concurrency_monitor")

    # Explicit READ COMMITTED: do not depend on the server default isolation level
    conn1.set_session(isolation_level="READ COMMITTED", autocommit=False)
    conn2.set_session(isolation_level="READ COMMITTED", autocommit=False)
    mon_conn.autocommit = True

    pid1 = conn1.get_backend_pid()
    pid2 = conn2.get_backend_pid()
    print(f"Session 1 PID: {pid1}, Session 2 PID: {pid2}")

    # Track fixtures for reliable teardown
    fixtures = {
        "church_created": False,
        "church_id": 1,
        "diocese_id": None,
        "parish_id": None,
        "congregation_id": None,
        "member_ids": []
    }

    active_worker = None
    primary_failure = None

    try:
        # ---------------------------------------------------------------------
        # 1. SETUP HIERARCHY FIXTURES (Dynamic IDs, no hardcoding)
        # ---------------------------------------------------------------------
        with conn1.cursor() as cur:
            # Check or insert singleton national church
            cur.execute("SELECT id FROM public.national_church WHERE id = 1")
            row = cur.fetchone()
            if not row:
                cur.execute(
                    "INSERT INTO public.national_church (id, name, code, status) "
                    "VALUES (1, 'ELCSA Verification Church', 'ELCSA_CONF', 'active')"
                )
                fixtures["church_created"] = True

            cur.execute(
                "INSERT INTO public.dioceses (national_church_id, name, code, status) "
                "VALUES (1, 'Concurrency Test Diocese', 'CTD_' || substr(md5(random()::text), 1, 6), 'active') "
                "RETURNING id"
            )
            fixtures["diocese_id"] = cur.fetchone()[0]

            cur.execute(
                "INSERT INTO public.parishes (diocese_id, name, code, status) "
                "VALUES (%s, 'Concurrency Test Parish', 'CTP_' || substr(md5(random()::text), 1, 6), 'active') "
                "RETURNING id",
                (fixtures["diocese_id"],)
            )
            fixtures["parish_id"] = cur.fetchone()[0]

            cur.execute(
                "INSERT INTO public.congregations (parish_id, name, code, country, is_preaching_post, status) "
                "VALUES (%s, 'Concurrency Test Congregation', 'CTC_' || substr(md5(random()::text), 1, 6), 'South Africa', FALSE, 'active') "
                "RETURNING id",
                (fixtures["parish_id"],)
            )
            fixtures["congregation_id"] = cur.fetchone()[0]
        conn1.commit()
        print(f"Hierarchy fixture initialized: Diocese={fixtures['diocese_id']}, Parish={fixtures['parish_id']}, Congregation={fixtures['congregation_id']}")

        # ---------------------------------------------------------------------
        # SCENARIO A: Affiliation Creation First -> Concurrent Deceased Transition
        # ---------------------------------------------------------------------
        print("\n--- Scenario A: Affiliation First -> Concurrent Deceased Transition ---")
        with conn1.cursor() as cur:
            cur.execute(
                "INSERT INTO public.members (first_names, last_name, status) "
                "VALUES ('Sipho', 'ScenarioA', 'active') RETURNING id"
            )
            member_a = cur.fetchone()[0]
            fixtures["member_ids"].append(member_a)
        conn1.commit()

        # Step A1: Session 1 inserts active affiliation with mandatory transfer_reason
        cur1 = conn1.cursor()
        cur1.execute(
            "INSERT INTO public.congregation_affiliations (member_id, congregation_id, start_date, is_current, transfer_reason) "
            "VALUES (%s, %s, CURRENT_DATE, TRUE, 'Scenario A Initial Affiliation')",
            (member_a, fixtures["congregation_id"])
        )
        print("Session 1 inserted active affiliation (holds parent member FOR SHARE row lock).")

        # Step A2: Session 2 in background thread attempts UPDATE members to deceased
        s2_a_result = {}
        s2_a_done = threading.Event()

        def session2_mark_deceased():
            try:
                cur2 = conn2.cursor()
                cur2.execute(
                    "UPDATE public.members SET status = 'deceased', date_of_death = CURRENT_DATE WHERE id = %s",
                    (member_a,)
                )
                conn2.commit()
                s2_a_result["status"] = "unexpected_success"
            except psycopg2.Error as e:
                conn2.rollback()
                s2_a_result["status"] = "failed"
                s2_a_result["pgcode"] = e.pgcode
                s2_a_result["message"] = str(e)
            finally:
                s2_a_done.set()

        t2_a = threading.Thread(target=session2_mark_deceased, name="Session2_Worker_A")
        t2_a.start()
        active_worker = t2_a

        # Step A3: Prove genuine lock blocking in pg_stat_activity
        lock_info_a = poll_for_lock_wait(mon_conn, blocked_pid=pid2, blocker_pid=pid1, timeout=5.0)
        print(f"Verified genuine lock blocking: {lock_info_a}")

        # Step A4: Session 1 commits
        conn1.commit()
        print("Session 1 committed transaction.")

        # Step A5: Session 2 unblocks and evaluates lifecycle trigger
        t2_a.join(timeout=5.0)
        assert s2_a_done.is_set(), "Scenario A incomplete: Session 2 worker did not finish"
        active_worker = None
        print(f"Scenario A Result: pgcode={s2_a_result.get('pgcode')}, message={s2_a_result.get('message', '').strip()}")
        assert s2_a_result.get("pgcode") == "23514", f"Expected SQLSTATE 23514 (check_violation), got {s2_a_result.get('pgcode')}"
        assert "Cannot mark member" in s2_a_result.get("message", ""), "Unexpected exception message in Scenario A"
        print("Pass: Scenario A verified genuine lock wait and SQLSTATE 23514 rejection.")

        # ---------------------------------------------------------------------
        # SCENARIO B: Deceased Transition First -> Concurrent Affiliation Creation
        # ---------------------------------------------------------------------
        print("\n--- Scenario B: Deceased Transition First -> Concurrent Affiliation Insertion ---")
        with conn1.cursor() as cur:
            cur.execute(
                "INSERT INTO public.members (first_names, last_name, status) "
                "VALUES ('Sipho', 'ScenarioB', 'active') RETURNING id"
            )
            member_b = cur.fetchone()[0]
            fixtures["member_ids"].append(member_b)
        conn1.commit()

        # Step B1: Session 1 marks member deceased (exclusive row lock on member)
        cur1.execute(
            "UPDATE public.members SET status = 'deceased', date_of_death = CURRENT_DATE WHERE id = %s",
            (member_b,)
        )
        print("Session 1 updated member to deceased (holds exclusive row lock).")

        # Step B2: Session 2 attempts to insert active affiliation concurrently
        s2_b_result = {}
        s2_b_done = threading.Event()

        def session2_insert_affiliation():
            try:
                cur2 = conn2.cursor()
                cur2.execute(
                    "INSERT INTO public.congregation_affiliations (member_id, congregation_id, start_date, is_current, transfer_reason) "
                    "VALUES (%s, %s, CURRENT_DATE, TRUE, 'Scenario B Attempted Affiliation')",
                    (member_b, fixtures["congregation_id"])
                )
                conn2.commit()
                s2_b_result["status"] = "unexpected_success"
            except psycopg2.Error as e:
                conn2.rollback()
                s2_b_result["status"] = "failed"
                s2_b_result["pgcode"] = e.pgcode
                s2_b_result["message"] = str(e)
            finally:
                s2_b_done.set()

        t2_b = threading.Thread(target=session2_insert_affiliation, name="Session2_Worker_B")
        t2_b.start()
        active_worker = t2_b

        # Step B3: Prove genuine lock blocking in pg_stat_activity
        lock_info_b = poll_for_lock_wait(mon_conn, blocked_pid=pid2, blocker_pid=pid1, timeout=5.0)
        print(f"Verified genuine lock blocking: {lock_info_b}")

        # Step B4: Session 1 commits
        conn1.commit()
        print("Session 1 committed transaction.")

        # Step B5: Session 2 unblocks and evaluates affiliation trigger
        t2_b.join(timeout=5.0)
        assert s2_b_done.is_set(), "Scenario B incomplete: Session 2 worker did not finish"
        active_worker = None
        print(f"Scenario B Result: pgcode={s2_b_result.get('pgcode')}, message={s2_b_result.get('message', '').strip()}")
        assert s2_b_result.get("pgcode") == "23514", f"Expected SQLSTATE 23514 (check_violation), got {s2_b_result.get('pgcode')}"
        assert "deceased member" in s2_b_result.get("message", ""), "Unexpected exception message in Scenario B"
        print("Pass: Scenario B verified genuine lock wait and SQLSTATE 23514 rejection.")

        # ---------------------------------------------------------------------
        # SCENARIO B2: Closed Affiliation Reactivation Rejection Test
        # ---------------------------------------------------------------------
        print("\n--- Scenario B2: Closed Affiliation Reactivation Rejection ---")
        with conn1.cursor() as cur:
            cur.execute(
                "INSERT INTO public.members (first_names, last_name, status) "
                "VALUES ('Sipho', 'ScenarioB2', 'active') RETURNING id"
            )
            member_c = cur.fetchone()[0]
            fixtures["member_ids"].append(member_c)

            cur.execute(
                "INSERT INTO public.congregation_affiliations (member_id, congregation_id, start_date, is_current, transfer_reason) "
                "VALUES (%s, %s, CURRENT_DATE, TRUE, 'Scenario B2 Initial Active') RETURNING id",
                (member_c, fixtures["congregation_id"])
            )
            affil_c = cur.fetchone()[0]

            # Cleanly close affiliation
            cur.execute(
                "UPDATE public.congregation_affiliations "
                "SET is_current = FALSE, end_date = CURRENT_DATE, transfer_reason = 'Relocated' "
                "WHERE id = %s",
                (affil_c,)
            )
        conn1.commit()

        # Attempt to reactivate closed affiliation (MUST FAIL with check_violation)
        reactivate_result = {}
        try:
            with conn2.cursor() as cur2:
                cur2.execute(
                    "UPDATE public.congregation_affiliations "
                    "SET is_current = TRUE, end_date = NULL "
                    "WHERE id = %s",
                    (affil_c,)
                )
            conn2.commit()
            reactivate_result["status"] = "unexpected_success"
        except psycopg2.Error as e:
            conn2.rollback()
            reactivate_result["status"] = "failed"
            reactivate_result["pgcode"] = e.pgcode
            reactivate_result["message"] = str(e)

        print(f"Reactivation Result: pgcode={reactivate_result.get('pgcode')}, message={reactivate_result.get('message', '').strip()}")
        assert reactivate_result.get("pgcode") == "23514", f"Expected SQLSTATE 23514, got {reactivate_result.get('pgcode')}"
        assert "Cannot reactivate a closed affiliation" in reactivate_result.get("message", "")
        print("Pass: Scenario B2 verified reactivation rejection (SQLSTATE 23514).")

    except BaseException as e:
        primary_failure = e
        raise
    finally:
        # ---------------------------------------------------------------------
        # CLEANUP: Reliable Teardown in reverse dependency order
        # ---------------------------------------------------------------------
        print("\n--- Cleaning up test fixtures ---")
        cleanup_errors = []
        # 1. Roll back the blocking transaction first so a waiting worker can proceed
        try:
            conn1.rollback()
        except Exception as e:
            cleanup_errors.append(f"conn1 rollback: {e}")
        # 2. Release and join any still-running worker before closing connections
        if active_worker is not None and not safe_cancel_and_join(active_worker, conn2, pid2, mon_conn):
            cleanup_errors.append("Session 2 worker could not be stopped")
        try:
            conn2.rollback()
        except Exception as e:
            cleanup_errors.append(f"conn2 rollback: {e}")
        try:
            with conn1.cursor() as cur:
                if fixtures["member_ids"]:
                    cur.execute(
                        "DELETE FROM public.congregation_affiliations WHERE member_id = ANY(%s::uuid[])",
                        (fixtures["member_ids"],)
                    )
                    cur.execute(
                        "DELETE FROM public.members WHERE id = ANY(%s::uuid[])",
                        (fixtures["member_ids"],)
                    )
                if fixtures["congregation_id"]:
                    cur.execute("DELETE FROM public.congregations WHERE id = %s", (fixtures["congregation_id"],))
                if fixtures["parish_id"]:
                    cur.execute("DELETE FROM public.parishes WHERE id = %s", (fixtures["parish_id"],))
                if fixtures["diocese_id"]:
                    cur.execute("DELETE FROM public.dioceses WHERE id = %s", (fixtures["diocese_id"],))
                if fixtures["church_created"]:
                    cur.execute("DELETE FROM public.national_church WHERE id = 1")
            conn1.commit()
            print("Cleanup completed successfully.")
        except Exception as e:
            cleanup_errors.append(f"fixture teardown: {e}")
            try:
                conn1.rollback()
            except Exception:
                pass
        finally:
            for c in (conn1, conn2, mon_conn):
                try:
                    c.close()
                except Exception as e:
                    cleanup_errors.append(f"close: {e}")
        if cleanup_errors:
            # Report cleanup errors without masking the original failure
            print("Cleanup errors: " + "; ".join(cleanup_errors), file=sys.stderr)
            if primary_failure is None:
                raise RuntimeError("Cleanup failed: " + "; ".join(cleanup_errors))

    print("--- ALL CONCURRENCY CHECKS COMPLETED SUCCESSFULLY ---")

if __name__ == "__main__":
    url = os.environ.get("DATABASE_URL")
    if not url:
        print("DATABASE_URL environment variable is required")
        sys.exit(1)
    run_concurrency_tests(url)
