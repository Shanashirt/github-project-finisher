import { Button } from "@/components/ui/button";
import Link from "@/components/compat/Link";
import type { AdminRegistrationRow } from "@/lib/legacy-store-types";
import { congregations } from "@/lib/data/organisation";
import { reviewRegistrationRequest } from "./actions";

const adminCongregationId = "congregation-003";

export default function AdminRegistrationsPage({
  registrationRequests,
  unavailable,
}: {
  registrationRequests: AdminRegistrationRow[];
  unavailable?: boolean;
}) {
  const congregation = congregations.find(
    (item) => item.id === adminCongregationId
  );

  const pendingRequests = registrationRequests.filter(
    (request) => request.status === "pending"
  );
  const approvedRequests = registrationRequests.filter(
    (request) =>
      request.status === "approved" &&
      request.activationLink
  );

  return (
    <main className="min-h-screen px-6 py-16 text-[#17202a]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-sm font-semibold text-[#477da4]"
        >
          â† Back to ELCSA
        </Link>

        <div className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
            Administration
          </p>

          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em]">
            Registration requests.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#17202a]/60">
            Review registration requests for{" "}
            <span className="font-semibold text-[#17202a]">
              {congregation?.name ?? "your congregation"}
            </span>
            .
          </p>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">
            Pending requests
          </h2>

          <div className="mt-5">
            {unavailable ? (
              <p role="status" className="glass rounded-[2rem] p-10 text-center">Registration records are unavailable while original database recovery is pending.</p>
            ) : pendingRequests.length === 0 ? (
              <div className="glass rounded-[2rem] p-10 text-center">
                <p className="text-lg font-semibold">
                  No pending registration requests.
                </p>

                <p className="mt-2 text-[#17202a]/50">
                  New requests will appear here.
                </p>
              </div>
            ) : (
              <div className="grid gap-5">
                {pendingRequests.map((request) => (
                  <article
                    key={request.id}
                    className="glass rounded-[2rem] p-8"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#477da4]">
                      Pending request
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold">
                      {request.firstName} {request.lastName}
                    </h3>

                    <p className="mt-2 text-[#17202a]/60">
                      {request.email}
                    </p>

                    <div className="mt-5 space-y-1 text-sm text-[#17202a]/60">
                      <p>
                        <span className="font-semibold text-[#17202a]">
                          Role:
                        </span>{" "}
                        {request.requestedRole === "member"
                          ? "Church Member"
                          : request.requestedRole === "secretary"
                            ? "Secretary"
                            : "Pastor / COS"}
                      </p>

                      <p>
                        <span className="font-semibold text-[#17202a]">
                          Submitted:
                        </span>{" "}
                        {new Date(
                          request.submittedAt
                        ).toLocaleDateString("en-ZA")}
                      </p>
                    </div>

                    <div className="mt-7 flex gap-3">
                      <form action={reviewRegistrationRequest}>
                        <input
                          type="hidden"
                          name="requestId"
                          value={request.id}
                        />

                        <input
                          type="hidden"
                          name="decision"
                          value="approved"
                        />

                        <Button variant="baseline" size="baseline"
                          type="submit"
                          className="rounded-full bg-[#17202a] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                        >
                          Accept
                        </Button>
                      </form>

                      <form action={reviewRegistrationRequest}>
                        <input
                          type="hidden"
                          name="requestId"
                          value={request.id}
                        />

                        <input
                          type="hidden"
                          name="decision"
                          value="declined"
                        />

                        <input
                          type="hidden"
                          name="reviewNote"
                          value="Registration request declined by congregation administrator."
                        />

                        <Button variant="baseline" size="baseline"
                          type="submit"
                          className="rounded-full border border-[#17202a]/15 bg-white/20 px-6 py-3 text-sm font-semibold text-[#17202a] transition hover:bg-white/40"
                        >
                          Decline
                        </Button>
                      </form>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {approvedRequests.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-semibold">
              Recently approved
            </h2>

            <div className="mt-5 grid gap-5">
              {approvedRequests.map((request) => (
                <article
                  key={request.id}
                  className="glass rounded-[2rem] p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#477da4]">
                    Account approved
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {request.firstName} {request.lastName}
                  </h3>

                  <p className="mt-2 text-[#17202a]/60">
                    {request.email}
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#17202a]/10 bg-white/30 p-5">
                    <p className="text-sm font-semibold">
                      24-hour activation link
                    </p>

                   {request.activationLink ? (
                    <Link
                        href={request.activationLink}
                        className="mt-3 block break-all text-sm font-semibold text-[#477da4] underline underline-offset-4"
                    >
                        {request.activationLink}
                    </Link>
                    ) : (
                    <p className="mt-3 text-sm text-[#17202a]/50">
                        Activation link unavailable.
                    </p>
                    )}

                    <p className="mt-3 text-xs text-[#17202a]/45">
                      Send this link to the approved user. The
                      link expires after 24 hours and can only
                      be used once.
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

