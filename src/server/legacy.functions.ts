/** Server-function boundary for the baseline workflows (M0 conversion of Next.js server actions). */
import { createServerFn } from "@tanstack/react-start";

const formData = (data: unknown) => {
  if (!(data instanceof FormData)) throw new Error("Expected form data.");
  return data;
};

export const loginFn = createServerFn({ method: "POST" })
  .inputValidator(formData)
  .handler(async ({ data }) => (await import("./legacy-actions.server")).login(data));

export const submitRegistrationFn = createServerFn({ method: "POST" })
  .inputValidator(formData)
  .handler(async ({ data }) =>
    (await import("./legacy-actions.server")).submitRegistrationRequest(data),
  );

export const reviewRegistrationFn = createServerFn({ method: "POST" })
  .inputValidator(formData)
  .handler(async ({ data }) => {
    await (await import("./legacy-actions.server")).reviewRegistrationRequest(data);
    return null;
  });

export const listAdminRegistrationsFn = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./legacy-actions.server")).listAdminRegistrations(),
);

export const getActivationPageDataFn = createServerFn({ method: "GET" })
  .inputValidator((data: { token: string }) => ({ token: String(data.token) }))
  .handler(async ({ data }) =>
    (await import("./legacy-actions.server")).getActivationPageData(data.token),
  );

export const activateAccountFn = createServerFn({ method: "POST" })
  .inputValidator(formData)
  .handler(async ({ data }) => (await import("./legacy-actions.server")).activateAccount(data));

export const getCurrentMemberFn = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./session.server")).getCurrentMember(),
);
