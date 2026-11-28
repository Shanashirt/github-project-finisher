/** UI adapters: no successful write or authentication is invented during database recovery. */
import { activateAccountFn, loginFn, reviewRegistrationFn, submitRegistrationFn } from "@/lib/legacy.functions";
export type LoginState = { error: string | null };
export type ActivationState = { error: string | null };
export async function login(_previousState: LoginState, form: FormData): Promise<LoginState> {
  return (await loginFn({ data: form })).state;
}
export async function activateAccount(_previousState: ActivationState, form: FormData): Promise<ActivationState> {
  return (await activateAccountFn({ data: form })).state;
}
export async function submitRegistrationRequest(form: FormData) {
  return submitRegistrationFn({ data: form });
}
export async function reviewRegistrationRequest(form: FormData) {
  await reviewRegistrationFn({ data: form });
}
