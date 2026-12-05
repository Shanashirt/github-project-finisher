-- =============================================================================
-- MILESTONE 1 VERIFICATION & REGRESSION TEST SUITE
-- File: tests/m1_regression_suite.sql
-- =============================================================================

DO $test_suite$
DECLARE
  v_church_id INT;
  v_diocese_id INT;
  v_parish_id INT;
  v_cong_id INT;
  v_preach_id INT;
  v_member_id UUID;
  v_member_active_affil UUID;
  v_affil_id BIGINT;
BEGIN
  RAISE NOTICE '=======================================================';
  RAISE NOTICE 'STARTING MILESTONE 1 REGRESSION TESTS';
  RAISE NOTICE '=======================================================';

  -- ---------------------------------------------------------------------------
  -- TEST 1: Hierarchy Insertion & Singleton Enforcement (INTEGER ID)
  -- ---------------------------------------------------------------------------
  INSERT INTO public.national_church (id, name, code, status)
  VALUES (1, 'Evangelical Lutheran Church in Southern Africa', 'ELCSA', 'active')
  RETURNING id INTO v_church_id;
  ASSERT v_church_id = 1, 'National church singleton ID must be 1';

  BEGIN
    INSERT INTO public.national_church (id, name, code) VALUES (2, 'Invalid', 'ELCSA_DUP');
    RAISE EXCEPTION 'Allowed duplicate national church';
  EXCEPTION WHEN check_violation THEN
    RAISE NOTICE 'Pass: National church singleton check enforced (chk_national_church_singleton)';
  END;

  INSERT INTO public.dioceses (national_church_id, name, code, status)
  VALUES (1, 'Western Diocese', 'WD', 'active')
  RETURNING id INTO v_diocese_id;

  -- Test Parish code NOT NULL
  BEGIN
    INSERT INTO public.parishes (diocese_id, name, code) VALUES (v_diocese_id, 'No Code Parish', NULL);
    RAISE EXCEPTION 'Allowed parish with NULL code';
  EXCEPTION WHEN not_null_violation THEN
    RAISE NOTICE 'Pass: Parishes.code NOT NULL constraint enforced (23502)';
  END;

  INSERT INTO public.parishes (diocese_id, name, code, status)
  VALUES (v_diocese_id, 'St Peter Parish', 'STP', 'active')
  RETURNING id INTO v_parish_id;

  INSERT INTO public.congregations (parish_id, name, code, physical_address, city_town, country, is_preaching_post, status)
  VALUES (v_parish_id, 'Lambothi Congregation', 'LAM', '104 Mission Road', 'Durban', 'South Africa', FALSE, 'active')
  RETURNING id INTO v_cong_id;

  INSERT INTO public.congregations (parish_id, name, code, physical_address, city_town, country, is_preaching_post, status)
  VALUES (v_parish_id, 'Outpost Preaching Post', 'OUT', 'Remote Valley Road', 'Eshowe', 'South Africa', TRUE, 'active')
  RETURNING id INTO v_preach_id;

  -- ---------------------------------------------------------------------------
  -- TEST 2: Member Lifecycle Status & Transition Protection (EXISTS check)
  -- ---------------------------------------------------------------------------
  INSERT INTO public.members (first_names, last_name, gender, date_of_birth, status)
  VALUES ('Sipho', 'Dlamini', 'male', '1985-04-12', 'active')
  RETURNING id INTO v_member_id;

  INSERT INTO public.congregation_affiliations (
    member_id, congregation_id, start_date, classification, verification_status, is_current, transfer_reason
  ) VALUES (
    v_member_id, v_cong_id, CURRENT_DATE, 'regular', 'unverified', TRUE, 'Initial regular registration'
  ) RETURNING id INTO v_affil_id;

  -- Attempt to transition member to deceased while active affiliation exists (MUST FAIL with check_violation)
  BEGIN
    UPDATE public.members
    SET status = 'deceased', date_of_death = CURRENT_DATE
    WHERE id = v_member_id;
    RAISE EXCEPTION 'Allowed member to transition to deceased while active affiliation exists';
  EXCEPTION WHEN check_violation THEN
    RAISE NOTICE 'Pass: Deceased transition blocked when active affiliations exist (fn_members_validate_lifecycle)';
  END;

  -- Close the active affiliation cleanly
  UPDATE public.congregation_affiliations
  SET is_current = FALSE, end_date = CURRENT_DATE, transfer_reason = 'Departed this life'
  WHERE id = v_affil_id;

  -- Now transition to deceased succeeds
  UPDATE public.members
  SET status = 'deceased', date_of_death = CURRENT_DATE
  WHERE id = v_member_id;
  RAISE NOTICE 'Pass: Member transitioned to deceased after closing active affiliation';

  -- Verify affiliation UPDATE cannot maintain or re-assert is_current = TRUE for deceased member
  BEGIN
    UPDATE public.congregation_affiliations
    SET is_current = TRUE, end_date = NULL
    WHERE id = v_affil_id;
    RAISE EXCEPTION 'Allowed affiliation update to active for deceased member';
  EXCEPTION WHEN check_violation THEN
    RAISE NOTICE 'Pass: Affiliation UPDATE blocked from re-activating or maintaining active status on deceased member';
  END;

  -- ---------------------------------------------------------------------------
  -- TEST 3: Restored Lifecycle Enums Validation
  -- ---------------------------------------------------------------------------
  UPDATE public.dioceses SET status = 'amalgamated' WHERE id = v_diocese_id;
  UPDATE public.dioceses SET status = 'dissolved' WHERE id = v_diocese_id;
  UPDATE public.dioceses SET status = 'active' WHERE id = v_diocese_id;

  UPDATE public.parishes SET status = 'amalgamated' WHERE id = v_parish_id;
  UPDATE public.parishes SET status = 'dissolved' WHERE id = v_parish_id;
  UPDATE public.parishes SET status = 'active' WHERE id = v_parish_id;

  UPDATE public.congregations SET status = 'closed' WHERE id = v_preach_id;
  UPDATE public.congregations SET status = 'amalgamated' WHERE id = v_preach_id;
  UPDATE public.congregations SET status = 'active' WHERE id = v_preach_id;
  RAISE NOTICE 'Pass: Lifecycle enums accepted all specified status values';

  -- ---------------------------------------------------------------------------
  -- TEST 4: Exclusion Constraint (Active Affiliation Overlap)
  -- ---------------------------------------------------------------------------
  INSERT INTO public.members (first_names, last_name, gender, date_of_birth, status)
  VALUES ('Thabo', 'Molefe', 'male', '1990-01-01', 'active')
  RETURNING id INTO v_member_active_affil;

  INSERT INTO public.congregation_affiliations (member_id, congregation_id, start_date, is_current, transfer_reason)
  VALUES (v_member_active_affil, v_cong_id, CURRENT_DATE, TRUE, 'Primary active affiliation');

  BEGIN
    INSERT INTO public.congregation_affiliations (member_id, congregation_id, start_date, is_current, transfer_reason)
    VALUES (v_member_active_affil, v_preach_id, CURRENT_DATE, TRUE, 'Attempted duplicate active affiliation');
    RAISE EXCEPTION 'Allowed second overlapping active affiliation';
  EXCEPTION WHEN exclusion_violation THEN
    RAISE NOTICE 'Pass: Exclusion constraint prevented overlapping active affiliations';
  END;

  -- ---------------------------------------------------------------------------
  -- TEST 5: Mandatory transfer_reason Constraint (NOT NULL Violation)
  -- ---------------------------------------------------------------------------
  BEGIN
    INSERT INTO public.congregation_affiliations (
      member_id, congregation_id, start_date, classification, verification_status, is_current, transfer_reason
    ) VALUES (
      v_member_active_affil, v_preach_id, CURRENT_DATE, 'regular', 'unverified', FALSE, NULL
    );
    RAISE EXCEPTION 'Allowed affiliation with NULL transfer_reason';
  EXCEPTION WHEN not_null_violation THEN
    RAISE NOTICE 'Pass: congregation_affiliations.transfer_reason NOT NULL constraint enforced (23502)';
  END;

  -- ---------------------------------------------------------------------------
  -- TEST 6: Strengthened Audit Log Privacy Redaction (Record-Specific INSERT & UPDATE)
  -- ---------------------------------------------------------------------------
  -- Verify specific congregation INSERT audit record excludes physical_address & city_town
  ASSERT NOT EXISTS (
    SELECT 1
    FROM public.audit_logs
    WHERE table_name = 'congregations'
      AND record_id = v_cong_id::TEXT
      AND action = 'insert'
      AND (
        changed_fields ? 'physical_address'
        OR changed_fields ? 'city_town'
      )
  ), 'Audit logs must not expose private congregation location fields on INSERT for congregation ' || v_cong_id;

  -- Execute UPDATE on sensitive fields
  UPDATE public.congregations
  SET physical_address = 'Private Test Address',
      city_town = 'Private Test Town'
  WHERE id = v_cong_id;

  -- Verify specific congregation UPDATE audit record excludes physical_address & city_town
  ASSERT NOT EXISTS (
    SELECT 1
    FROM public.audit_logs
    WHERE table_name = 'congregations'
      AND record_id = v_cong_id::TEXT
      AND action = 'update'
      AND (
        changed_fields ? 'physical_address'
        OR changed_fields ? 'city_town'
      )
  ), 'Audit logs must not expose private congregation location fields on UPDATE for congregation ' || v_cong_id;

  -- Verify member privacy redaction on audit_logs (date_of_birth, date_of_death)
  ASSERT NOT EXISTS (
    SELECT 1
    FROM public.audit_logs
    WHERE table_name = 'members'
      AND record_id = v_member_id::TEXT
      AND (
        changed_fields ? 'date_of_birth'
        OR changed_fields ? 'date_of_death'
      )
  ), 'Audit logs must not expose private member dates (DOB/DOD) for member ' || v_member_id;

  RAISE NOTICE 'Pass: Audit logs do not contain physical_address, city_town, date_of_birth, or date_of_death';

  RAISE NOTICE '=======================================================';
  RAISE NOTICE 'ALL DDL & DATA INTEGRITY TESTS PASSED';
  RAISE NOTICE '=======================================================';
END;
$test_suite$;

-- =============================================================================
-- TEST 7: PUBLIC DIRECTORY PRIVACY & ROLE PERMISSION TESTS (ANON & AUTHENTICATED)
-- =============================================================================

-- 7.1 Test Role: anon
SET ROLE anon;

DO $anon_priv$
BEGIN
  -- 1. Direct SELECT on physical_address MUST FAIL (42501)
  BEGIN
    PERFORM physical_address FROM public.congregations LIMIT 1;
    RAISE EXCEPTION 'anon was able to SELECT physical_address directly';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'Pass: anon direct SELECT physical_address denied (42501)';
  END;

  -- 2. Direct SELECT on city_town MUST FAIL (42501)
  BEGIN
    PERFORM city_town FROM public.congregations LIMIT 1;
    RAISE EXCEPTION 'anon was able to SELECT city_town directly';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'Pass: anon direct SELECT city_town denied (42501)';
  END;

  -- 3. SELECT * on congregations MUST FAIL (42501)
  BEGIN
    EXECUTE 'SELECT * FROM public.congregations LIMIT 1';
    RAISE EXCEPTION 'anon was able to execute SELECT * on public.congregations';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'Pass: anon SELECT * on public.congregations denied (42501)';
  END;

  -- 4. Querying approved public directory fields MUST SUCCEED
  BEGIN
    PERFORM congregation_id, congregation_name, is_preaching_post, country, parish_name, diocese_name
    FROM public.public_directory LIMIT 1;
    RAISE NOTICE 'Pass: anon can query approved public_directory fields';
  END;

  -- 5. Querying city_town from public_directory MUST FAIL (42703 undefined column)
  BEGIN
    EXECUTE 'SELECT city_town FROM public.public_directory LIMIT 1';
    RAISE EXCEPTION 'public_directory exposed city_town';
  EXCEPTION WHEN undefined_column THEN
    RAISE NOTICE 'Pass: city_town does not exist on public_directory view (42703)';
  END;

  -- 6. Querying physical_address from public_directory MUST FAIL (42703 undefined column)
  BEGIN
    EXECUTE 'SELECT physical_address FROM public.public_directory LIMIT 1';
    RAISE EXCEPTION 'public_directory exposed physical_address';
  EXCEPTION WHEN undefined_column THEN
    RAISE NOTICE 'Pass: physical_address does not exist on public_directory view (42703)';
  END;
END;
$anon_priv$;

-- 7.2 Test Role: authenticated
SET ROLE authenticated;

DO $auth_priv$
BEGIN
  -- 1. Direct SELECT on physical_address MUST FAIL (42501)
  BEGIN
    PERFORM physical_address FROM public.congregations LIMIT 1;
    RAISE EXCEPTION 'authenticated was able to SELECT physical_address directly';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'Pass: authenticated direct SELECT physical_address denied (42501)';
  END;

  -- 2. Direct SELECT on city_town MUST FAIL (42501)
  BEGIN
    PERFORM city_town FROM public.congregations LIMIT 1;
    RAISE EXCEPTION 'authenticated was able to SELECT city_town directly';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'Pass: authenticated direct SELECT city_town denied (42501)';
  END;

  -- 3. SELECT * on congregations MUST FAIL (42501)
  BEGIN
    EXECUTE 'SELECT * FROM public.congregations LIMIT 1';
    RAISE EXCEPTION 'authenticated was able to execute SELECT * on public.congregations';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'Pass: authenticated SELECT * on public.congregations denied (42501)';
  END;

  -- 4. Querying approved public directory fields MUST SUCCEED
  BEGIN
    PERFORM congregation_id, congregation_name, is_preaching_post, country, parish_name, diocese_name
    FROM public.public_directory LIMIT 1;
    RAISE NOTICE 'Pass: authenticated can query approved public_directory fields';
  END;

  -- 5. Querying city_town from public_directory MUST FAIL (42703)
  BEGIN
    EXECUTE 'SELECT city_town FROM public.public_directory LIMIT 1';
    RAISE EXCEPTION 'public_directory exposed city_town to authenticated';
  EXCEPTION WHEN undefined_column THEN
    RAISE NOTICE 'Pass: city_town does not exist on public_directory view (42703)';
  END;

  -- 6. Querying physical_address from public_directory MUST FAIL (42703)
  BEGIN
    EXECUTE 'SELECT physical_address FROM public.public_directory LIMIT 1';
    RAISE EXCEPTION 'public_directory exposed physical_address to authenticated';
  EXCEPTION WHEN undefined_column THEN
    RAISE NOTICE 'Pass: physical_address does not exist on public_directory view (42703)';
  END;
END;
$auth_priv$;

RESET ROLE;
