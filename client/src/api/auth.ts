import axios from "./axios";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: AuthUser;
}

export interface MeResponse {
  success: boolean;
  user: AuthUser;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  verificationCode?: string;
}

export interface VerifyCodeData {
  email: string;
  code: string;
}

export interface ResetPasswordData {
  email: string;
  password: string;
}

export async function registerUser(data: RegisterData): Promise<AuthResponse> {
  const response = await axios.post("/auth/register", data);
  return response.data;
}

export async function loginUser(data: LoginData): Promise<AuthResponse> {
  const response = await axios.post("/auth/login", data);
  return response.data;
}

export async function logoutUser() {
  const response = await axios.post("/auth/logout");
  return response.data;
}

export async function getCurrentUser(): Promise<MeResponse> {
  const response = await axios.get("/auth/me");
  return response.data;
}

export async function forgotPassword(
  data: ForgotPasswordData
): Promise<ForgotPasswordResponse> {
  const response = await axios.post("/auth/forgot-password", data);
  return response.data;
}

export async function verifyCode(data: VerifyCodeData) {
  const response = await axios.post("/auth/verify-code", data);
  return response.data;
}

export async function verifyEmail(data: VerifyCodeData) {
  const response = await axios.post("/auth/verify-email", data);
  return response.data;
}

export async function resetPassword(data: ResetPasswordData) {
  const response = await axios.post("/auth/reset-password", data);
  return response.data;
}
