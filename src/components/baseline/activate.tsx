import type { ActivationToken, Member, User } from "@/lib/types";
import ActivationForm from "./ActivationForm";
type ActivatePageProps = {
  token: string;
  activationToken: ActivationToken | null;
  user: User | null;
  member: Member | null;
};
export default function ActivatePage({
  token,
  activationToken,
  user,
  member,
}: ActivatePageProps) {
  if (!activationToken) {
    return (
      <main className="min-h-screen px-6 py-24 text-[#17202a]">
        <div className="mx-auto max-w-xl glass rounded-[2rem] p-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
            Account activation
          </p>
          <h1 className="mt-4 text-4xl font-semibold">
            Invalid activation link.
          </h1>
          <p className="mt-5 leading-7 text-[#17202a]/60">
            This activation link is invalid or has already been used.
          </p>
        </div>
      </main>
    );
  }
  const expiresAt = new Date(
    activationToken.expiresAt
  );
  if (expiresAt.getTime() <= Date.now()) {
    return (
      <main className="min-h-screen px-6 py-24 text-[#17202a]">
        <div className="mx-auto max-w-xl glass rounded-[2rem] p-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
            Account activation
          </p>
          <h1 className="mt-4 text-4xl font-semibold">
            Activation link expired.
          </h1>
          <p className="mt-5 leading-7 text-[#17202a]/60">
            This activation link was valid for 24 hours and has now
            expired. Please contact your congregation administrator
            for a new activation link.
          </p>
        </div>
      </main>
    );
  }
    if (!user) {
    return (
      <main className="min-h-screen px-6 py-24 text-[#17202a]">
        <div className="mx-auto max-w-xl glass rounded-[2rem] p-10 text-center">
          <h1 className="text-4xl font-semibold">
            Account not found.
          </h1>
          <p className="mt-5 leading-7 text-[#17202a]/60">
            We couldn't find the account associated with this
            activation link.
          </p>
        </div>
      </main>
    );
  }
    return (
    <main className="min-h-screen px-6 py-24 text-[#17202a]">
      <div className="mx-auto max-w-xl">
        <div className="glass rounded-[2rem] p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
            Welcome to ELCSA
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
            Activate your account.
          </h1>
          <p className="mt-5 leading-7 text-[#17202a]/60">
            Welcome{" "}
            <span className="font-semibold text-[#17202a]">
              {member?.firstName ?? "Member"}
            </span>
            . Your registration has been approved.
          </p>
          <ActivationForm token={token} />
          <p className="mt-6 text-center text-xs text-[#17202a]/45">
            This activation link expires after 24 hours.
          </p>
        </div>
      </div>
    </main>
  );
}