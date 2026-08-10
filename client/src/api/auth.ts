import axios from "./axios";

// =========================
// TYPES
// =========================

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: AuthUser;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
}

// =========================
// REGISTER
// =========================

export async function registerUser(
  data: RegisterData
): Promise<AuthResponse> {
  const response = await axios.post(
    "/auth/register",
    data
  );

  return response.data;
}

// =========================
// LOGIN
// =========================

export async function loginUser(
  data: LoginData
): Promise<AuthResponse> {
  const response = await axios.post(
    "/auth/login",
    data
  );

  return response.data;
}

// =========================
// PROFILE
// =========================

export async function getProfile() {
  const response = await axios.get(
    "/auth/profile"
  );

  return response.data;
}

// =========================
// FORGOT PASSWORD
// =========================

export async function forgotPassword(
  data: ForgotPasswordData
): Promise<ForgotPasswordResponse> {
  const response = await axios.post(
    "/auth/forgot-password",
    data
  );

  return response.data;
}

// =========================
// VERIFY CODE
// =========================

export interface VerifyCodeData {
  email: string;
  code: string;
}

export async function verifyCode(
  data: VerifyCodeData
) {
  const response = await axios.post(
    "/auth/verify-code",
    data
  );

  return response.data;
}

// =========================
// RESET PASSWORD
// =========================

export interface ResetPasswordData {
  email: string;
  password: string;
}

export async function resetPassword(
  data: ResetPasswordData
) {
  const response = await axios.post(
    "/auth/reset-password",
    data
  );

  return response.data;
}
