import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { verifyEmail } from "../api/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import AuthLayout from "../layouts/AuthLayout";

const verifySchema = z.object({
  code: z.string().length(6, "Verification code must be 6 digits.").regex(/^\d+$/, "Only numbers are allowed."),
});

type VerifyFormData = z.infer<typeof verifySchema>;

function VerifyEmail() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("verifyEmail") || "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyFormData>({
    resolver: zodResolver(verifySchema),
  });

  async function onSubmit(data: VerifyFormData) {
    if (!email) {
      alert("Your verification session has expired. Please register again.");
      navigate("/register");
      return;
    }

    try {
      await verifyEmail({ email, code: data.code });
      alert("Email verified successfully.");
      navigate("/login");
    } catch (error: any) {
      alert(error.response?.data?.message || "Verification failed.");
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold text-white">Verify email</h1>
        <p className="mt-2 text-sm text-slate-400">Enter the 6-digit code sent to your inbox.</p>

        {email && <p className="mt-3 text-sm text-slate-500">{email}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-slate-300">Verification code</label>
            <Input {...register("code")} type="text" inputMode="numeric" maxLength={6} placeholder="123456" className="text-center tracking-[0.45em]" />
            {errors.code && <p className="mt-1 text-sm text-red-400">{errors.code.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Verifying..." : "Verify email"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          <Link to="/register" className="font-medium text-white hover:underline">
            Back to registration
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default VerifyEmail;