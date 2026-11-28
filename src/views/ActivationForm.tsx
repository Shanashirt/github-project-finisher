import { Button } from "@/components/ui/button";

import { useActionState } from "react";
import {
  activateAccount,
  type ActivationState,
} from "./actions";

const initialState: ActivationState = {
  error: null,
};

export default function ActivationForm({
  token,
}: {
  token: string;
}) {
  const [state, formAction, isPending] = useActionState(
    activateAccount,
    initialState
  );

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <input
        type="hidden"
        name="token"
        value={token}
      />

      {state.error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5"
        >
          <p className="font-semibold">
            Activation failed
          </p>

          <p className="mt-1 text-sm text-[#17202a]/60">
            {state.error}
          </p>
        </div>
      )}

      <div>
        <label
          htmlFor="password"
          className="text-sm font-semibold"
        >
          Create password
        </label>

        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="mt-2 w-full rounded-2xl border border-[#17202a]/10 bg-white/40 px-5 py-4 outline-none"
          placeholder="At least 8 characters"
        />
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          className="text-sm font-semibold"
        >
          Confirm password
        </label>

        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="mt-2 w-full rounded-2xl border border-[#17202a]/10 bg-white/40 px-5 py-4 outline-none"
          placeholder="Repeat your password"
        />
      </div>

      <Button variant="baseline" size="baseline"
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-[#17202a] px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending
          ? "Activating..."
          : "Activate account"}
      </Button>
    </form>
  );
}