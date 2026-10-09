import { api } from "./client";

export type SignUpPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
};

export type VerifyAccountPayload = {
  registeredEmail: string;
  otp: string;
};

export type RegenerateOtpPayload = {
  registeredEmail: string;
  expiredOtp: string;
};

export type SignInPayload = {
  username: string;
  password: string;
  rememberMe?: boolean;
};

export type InitPasswordResetPayload = {
  emailAddress: string;
};

export type ResetPasswordPayload = {
  password: string;
  confirmPassword: string;
  resetToken: string;
};

export type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  roles: string;
  isActive: boolean;
  createAt: string;
};

export type SignInResponse = {
  authenticationToken: string;
};

export type SignUpResponse = {
  userId: string;
  fullName: string;
  email: string;
  lifespan: string;
};

export type RegenerateOtpResponse = {
  lifespan: string;
};

export const authApi = {
  signUp: (payload: SignUpPayload) =>
    api.post<SignUpResponse>("/api/auth/user/sign-up", payload),

  completeGuestSignUp: (payload: SignUpPayload) =>
    api.post<SignUpResponse>("/api/auth/guest-user/sign-up-completion", payload),

  verifyAccount: (payload: VerifyAccountPayload) =>
    api.put<void>("/api/auth/user/verify-account", payload),

  regenerateOtp: (payload: RegenerateOtpPayload) =>
    api.put<RegenerateOtpResponse>("/api/auth/user/regenerate-otp", payload),

  signIn: (payload: SignInPayload) => api.post<SignInResponse>("/api/auth/sign-in", payload),

  resendVerificationToken: (payload: { email: string }) =>
    api.post<string>("/api/auth/resend-verification-token", payload),

  me: () => api.post<AuthUser>("/api/auth/me"),

  initPasswordReset: (payload: InitPasswordResetPayload) =>
    api.post<void>("/api/auth/init-password-reset", payload),

  resetPassword: (payload: ResetPasswordPayload) =>
    api.post<void>("/api/auth/reset-password", payload),
};
