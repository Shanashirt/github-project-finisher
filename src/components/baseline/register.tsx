import { Button } from "@/components/ui/button";

import Link from "@/components/compat/Link";
import { useMemo, useState } from "react";
import {
  dioceses,
  parishes,
  congregations,
} from "@/lib/data/organisation";
import { submitRegistrationRequest } from "./actions";

const roles = [
  { value: "member", label: "Church Member" },
  { value: "secretary", label: "Secretary" },
  { value: "pastor", label: "Pastor / COS" },
] as const;

export default function RegisterPage() {
  const [dioceseId, setDioceseId] = useState("");
  const [parishId, setParishId] = useState("");
  const [congregationId, setCongregationId] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableParishes = useMemo(
    () =>
      parishes.filter(
        (parish) => parish.dioceseId === dioceseId
      ),
    [dioceseId]
  );

  const availableCongregations = useMemo(
    () =>
      congregations.filter(
        (congregation) => congregation.parishId === parishId
      ),
    [parishId]
  );

  function handleDioceseChange(
    event: React.ChangeEvent<HTMLSelectElement>
  ) {
    setDioceseId(event.target.value);
    setParishId("");
    setCongregationId("");
  }

  function handleParishChange(
    event: React.ChangeEvent<HTMLSelectElement>
  ) {
    setParishId(event.target.value);
    setCongregationId("");
  }

  if (submitted) {
    return (
      <main className="min-h-screen px-6 py-16 text-[#17202a]">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/"
            className="text-sm font-semibold text-[#477da4]"
          >
            ← Back to ELCSA
          </Link>

          <div className="glass mt-16 rounded-[2rem] p-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Request submitted
            </p>

            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Your registration is pending.
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-[#17202a]/60">
              Your request has been submitted successfully. An
              authorised administrator will review your registration
              before your account becomes active.
            </p>

            <Link
              href="/"
              className="mt-8 inline-flex rounded-full bg-[#17202a] px-7 py-3.5 text-sm font-semibold text-white"
            >
              Return home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-16 text-[#17202a]">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-sm font-semibold text-[#477da4]"
        >
          ← Back to ELCSA
        </Link>

        <div className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
            Join ELCSA
          </p>

          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em]">
            Request an account.
          </h1>

          <p className="mt-5 text-lg leading-8 text-[#17202a]/60">
            Submit your details and select your church location and
            requested role. Your account will only become active after
            an authorised administrator reviews your request.
          </p>
        </div>

        <form
        action={async (formData) => {
            const result = await submitRegistrationRequest(formData);
            setError(result.error);
            if (result.success) setSubmitted(true);
        }}
        className="glass mt-12 rounded-[2rem] p-8 sm:p-10"
        >
          {error && <p role="alert" className="mb-6 text-foreground">{error}</p>}
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold">
                First name
              </span>

              <input
                type="text"
                name="firstName"
                required
                className="mt-2 w-full rounded-2xl border border-white/50 bg-white/30 px-4 py-3 outline-none"
                placeholder="First name"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold">
                Last name
              </span>

              <input
                type="text"
                name="lastName"
                required
                className="mt-2 w-full rounded-2xl border border-white/50 bg-white/30 px-4 py-3 outline-none"
                placeholder="Last name"
              />
            </label>
          </div>

          <label className="mt-6 block">
            <span className="text-sm font-semibold">
              Email address
            </span>

            <input
              type="email"
              name="email"
              required
              className="mt-2 w-full rounded-2xl border border-white/50 bg-white/30 px-4 py-3 outline-none"
              placeholder="you@example.com"
            />
          </label>

          <label className="mt-6 block">
            <span className="text-sm font-semibold">
              Diocese
            </span>

            <select
              name="dioceseId"
              value={dioceseId}
              onChange={handleDioceseChange}
              required
              className="mt-2 w-full rounded-2xl border border-white/50 bg-white/30 px-4 py-3 outline-none"
            >
              <option value="" disabled>
                Select your diocese
              </option>

              {dioceses.map((diocese) => (
                <option
                  key={diocese.id}
                  value={diocese.id}
                >
                  {diocese.name}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-6 block">
            <span className="text-sm font-semibold">
              Parish
            </span>

            <select
              name="parishId"
              value={parishId}
              onChange={handleParishChange}
              disabled={!dioceseId}
              required
              className="mt-2 w-full rounded-2xl border border-white/50 bg-white/30 px-4 py-3 outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="" disabled>
                {dioceseId
                  ? "Select your parish"
                  : "Select a diocese first"}
              </option>

              {availableParishes.map((parish) => (
                <option
                  key={parish.id}
                  value={parish.id}
                >
                  {parish.name}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-6 block">
            <span className="text-sm font-semibold">
              Congregation
            </span>

            <select
              name="congregationId"
              value={congregationId}
              onChange={(event) =>
                setCongregationId(event.target.value)
              }
              disabled={!parishId}
              required
              className="mt-2 w-full rounded-2xl border border-white/50 bg-white/30 px-4 py-3 outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="" disabled>
                {parishId
                  ? "Select your congregation"
                  : "Select a parish first"}
              </option>

              {availableCongregations.map((congregation) => (
                <option
                  key={congregation.id}
                  value={congregation.id}
                >
                  {congregation.name}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-6 block">
            <span className="text-sm font-semibold">
              Requested role
            </span>

            <select
              name="requestedRole"
              required
              defaultValue=""
              className="mt-2 w-full rounded-2xl border border-white/50 bg-white/30 px-4 py-3 outline-none"
            >
              <option value="" disabled>
                Select a role
              </option>

              {roles.map((role) => (
                <option
                  key={role.value}
                  value={role.value}
                >
                  {role.label}
                </option>
              ))}
            </select>
          </label>

          <div className="mt-8 rounded-2xl bg-white/20 p-5 text-sm leading-6 text-[#17202a]/60">
            Selecting a role does not automatically grant that role.
            Your request must be reviewed and approved by an authorised
            administrator.
          </div>

          <Button variant="baseline" size="baseline"
            type="submit"
            className="mt-8 w-full rounded-full bg-[#17202a] px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Submit registration request
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-[#17202a]/50">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#477da4]"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}