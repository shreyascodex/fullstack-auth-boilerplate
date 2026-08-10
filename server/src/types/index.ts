export interface User {
  id: string;
  name: string;
  email: string;
  password: string;

  verificationCode?: string;
  verificationCodeExpires?: number;

  verificationAttempts: number;
  verificationLockedUntil?: number;

  canResetPassword?: boolean;
}