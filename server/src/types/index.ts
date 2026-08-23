export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  emailVerified: boolean;
  verificationCode?: string | null;
  verificationCodeExpires?: Date | null;
  resetCode?: string | null;
  resetCodeExpires?: Date | null;
  canResetPassword: boolean;
  createdAt: Date;
  updatedAt: Date;
}