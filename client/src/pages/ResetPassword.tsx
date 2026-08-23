import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

import { resetPassword } from "../api/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import AuthLayout from "../layouts/AuthLayout";

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

function ResetPassword() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("resetEmail");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  async function onSubmit(data: ResetPasswordFormData) {
    if (!email) {
      alert("Your reset request is missing. Please request a new code.");
      navigate("/forgot-password");
      return;
    }

    try {
      await resetPassword({ email, password: data.password });
      sessionStorage.removeItem("resetEmail");
      alert("Password reset successfully.");
      navigate("/login");
    } catch (error: any) {
      alert(error.response?.data?.message || "Unable to reset password.");
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold text-white">New password</h1>
        <p className="mt-2 text-sm text-slate-400">Choose a strong password for your account.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-slate-300">New password</label>
            <Input {...register("password")} type="password" placeholder="••••••••" />
            {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>}
          </div>

          <div>
            <label className="text-sm text-slate-300">Confirm password</label>
            <Input {...register("confirmPassword")} type="password" placeholder="Re-enter password" />
            {errors.confirmPassword && <p className="mt-1 text-sm text-red-400">{errors.confirmPassword.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Updating..." : "Update password"}
          </Button>
        </form>
      </Card>
    </AuthLayout>
  );
}

export default ResetPassword;