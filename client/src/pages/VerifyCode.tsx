import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { verifyCode } from "../api/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import AuthLayout from "../layouts/AuthLayout";

const verifyCodeSchema = z.object({
  code: z.string().length(6, "Verification code must be 6 digits.").regex(/^\d+$/, "Only numbers are allowed."),
});

type VerifyCodeFormData = z.infer<typeof verifyCodeSchema>;

function VerifyCode() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("resetEmail");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyCodeFormData>({
    resolver: zodResolver(verifyCodeSchema),
  });

  async function onSubmit(data: VerifyCodeFormData) {
    if (!email) {
      alert("Your reset session has expired. Please request a new code.");
      navigate("/forgot-password");
      return;
    }

    try {
      await verifyCode({ email, code: data.code });
      alert("Verification successful.");
      navigate("/reset-password");
    } catch (error: any) {
      alert(error.response?.data?.message || "Invalid verification code.");
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold text-white">Verify code</h1>
        <p className="mt-2 text-sm text-slate-400">Enter the 6-digit code sent to your email.</p>

        {email && <p className="mt-3 text-sm text-slate-500">{email}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-slate-300">Verification code</label>
            <Input {...register("code")} type="text" inputMode="numeric" maxLength={6} placeholder="123456" className="text-center tracking-[0.45em]" />
            {errors.code && <p className="mt-1 text-sm text-red-400">{errors.code.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Verifying..." : "Verify code"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Need a new code? {" "}
          <Link to="/forgot-password" className="font-medium text-white hover:underline">
            Request again
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default VerifyCode;
