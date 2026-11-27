/**
 * Client-side equivalents of the baseline server-action imports, keeping the same
 * names and signatures used by the page modules (useActionState / form action).
 */
import {
  activateAccountFn,
  loginFn,
  reviewRegistrationFn,
  submitRegistrationFn,
} from "@/server/legacy.functions";

export type LoginState = { error: string | null };
export type ActivationState = { error: string | null };

let invalidate: (() => Promise<void> | void) | null = null;
/** Mirrors Next's revalidatePath: the route registers its router invalidation here. */
export function registerRevalidate(fn: (() => Promise<void> | void) | null) {
  invalidate = fn;
}

function follow(redirectTo?: string) {
  if (redirectTo) window.location.assign(redirectTo);
}

export async function login(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const result = await loginFn({ data: formData });
  follow(result.redirectTo);
  return result.state;
}

export async function activateAccount(
  _previousState: ActivationState,
  formData: FormData,
): Promise<ActivationState> {
  const result = await activateAccountFn({ data: formData });
  follow(result.redirectTo);
  return result.state;
}

export async function submitRegistrationRequest(formData: FormData) {
  return submitRegistrationFn({ data: formData });
}

export async function reviewRegistrationRequest(formData: FormData) {
  await reviewRegistrationFn({ data: formData });
  await invalidate?.();
}
