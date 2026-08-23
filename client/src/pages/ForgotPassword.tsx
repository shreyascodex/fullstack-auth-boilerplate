import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { forgotPassword } from "../api/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import AuthLayout from "../layouts/AuthLayout";

const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email."),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

function ForgotPassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(data: ForgotPasswordFormData) {
    try {
      const response = await forgotPassword({
        email: data.email.trim().toLowerCase(),
      });

      sessionStorage.setItem("resetEmail", data.email.trim().toLowerCase());
      alert(response.message || "A reset code has been sent.");
      navigate("/verify-code");
    } catch (error: any) {
      alert(error.response?.data?.message || "Unable to send the reset code.");
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold text-white">Reset password</h1>
        <p className="mt-2 text-sm text-slate-400">Enter the email associated with your account.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-slate-300">Email</label>
            <Input {...register("email")} type="email" placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send reset code"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Remembered it? {" "}
          <Link to="/login" className="font-medium text-white hover:underline">
            Back to login
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default ForgotPassword;