import { Button } from "@/components/ui/button";

import Link from "@/components/compat/Link";
import { useActionState } from "react";
import { login, type LoginState } from "./actions";

const initialState: LoginState = {
  error: null,
};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    login,
    initialState
  );

  return (
    <main className="min-h-screen px-6 py-24 text-[#17202a]">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="text-sm font-semibold text-[#477da4]"
        >
          ← Back to ELCSA
        </Link>

        <div className="mt-10 glass rounded-[2rem] p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
            Member Portal
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
            Sign in.
          </h1>

          <p className="mt-5 leading-7 text-[#17202a]/60">
            Sign in to access your ELCSA member account.
          </p>

          {state.error && (
            <div
              role="alert"
              className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-5"
            >
              <p className="font-semibold">
                Sign-in failed
              </p>

              <p className="mt-1 text-sm text-[#17202a]/60">
                {state.error}
              </p>
            </div>
          )}

          <form action={formAction} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="text-sm font-semibold"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-2 w-full rounded-2xl border border-[#17202a]/10 bg-white/40 px-5 py-4 outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm font-semibold"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="mt-2 w-full rounded-2xl border border-[#17202a]/10 bg-white/40 px-5 py-4 outline-none"
                placeholder="Your password"
              />
            </div>

            <Button variant="baseline" size="baseline"
              type="submit"
              disabled={isPending}
              className="w-full rounded-full bg-[#17202a] px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#17202a]/50">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#477da4]"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}