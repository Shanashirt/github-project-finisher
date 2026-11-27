export type ScopeType =
  | "elcsa"
  | "diocese"
  | "parish"
  | "congregation";

export type UserRole =
  | "congregation_admin"
  | "pastor"
  | "secretary"
  | "member";

export type RegistrationStatus =
  | "pending"
  | "approved"
  | "declined";

export type Diocese = {
  id: string;
  name: string;
};

export type Parish = {
  id: string;
  name: string;
  dioceseId: string;
};

export type Congregation = {
  id: string;
  name: string;
  parishId: string;
};

export type Member = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  congregationId: string;
};

export type User = {
  id: string;
  memberId: string;
  userId: string;
  role: UserRole;
  scopeType: ScopeType;
  scopeId: string;
  active: boolean;
  passwordHash?: string;
};

export type RegistrationRequest = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  requestedRole: UserRole;
  congregationId: string;
  status: RegistrationStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewNote?: string;
  activationLink?: string;
};

export type ActivationToken = {
  id: string;
  userId: string;
  token: string;
  expiresAt: string;
  used: boolean;
  createdAt: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  scopeType: ScopeType;
  scopeId?: string;
};

export type Sermon = {
  id: string;
  title: string;
  description: string;
  date: string;
  scopeType: ScopeType;
  scopeId?: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  scopeType: ScopeType;
  scopeId?: string;
};

export type Reminder = {
  id: string;
  title: string;
  content: string;
  date: string;
  scopeType: ScopeType;
  scopeId?: string;
};

export type Ministry = {
  id: string;
  name: string;
  description: string;
  congregationId: string;
};