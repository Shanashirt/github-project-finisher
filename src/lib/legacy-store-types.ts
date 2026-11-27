/** Row shape returned by the baseline admin registrations query (b4a31f8). */
export type AdminRegistrationRow = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  congregationId: string;
  requestedRole: string;
  status: string;
  activationLink: string | null;
  reviewNote: string | null;
  reviewedBy: string | null;
  submittedAt: string;
  reviewedAt: string | null;
};
