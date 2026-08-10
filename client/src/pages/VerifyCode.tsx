import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

import { verifyCode } from "../api/auth";

const verifyCodeSchema = z.object({
  code: z
    .string()
    .length(6, "Verification code must be 6 digits")
    .regex(/^\d+$/, "Verification code must contain only numbers"),
});

type VerifyCodeFormData =
  z.infer<typeof verifyCodeSchema>;

function VerifyCode() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyCodeFormData>({
    resolver: zodResolver(verifyCodeSchema),
  });

  const email =
    sessionStorage.getItem("resetEmail");

  async function onSubmit(
    data: VerifyCodeFormData
  ) {
    if (!email) {
      alert(
        "Your reset session has expired. Please request a new code."
      );

      navigate("/forgot-password");
      return;
    }

    try {
      const response = await verifyCode({
        email,
        code: data.code,
      });

      console.log(response);

      alert(
        response.message ||
          "Verification successful!"
      );

      navigate("/reset-password");
    } catch (error: any) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Invalid verification code."
      );
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold">
          Verify Code
        </h1>

        <p className="mt-2 text-neutral-400">
          Enter the 6-digit verification code sent
          to your email.
        </p>

        {email && (
          <p className="mt-3 text-sm text-neutral-500">
            {email}
          </p>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="text-sm text-neutral-300">
              Verification Code
            </label>

            <Input
              {...register("code")}
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit code"
            />

            {errors.code && (
              <p className="mt-1 text-sm text-red-400">
                {errors.code.message}
              </p>
            )}
          </div>

          <Button type="submit">
            Verify Code
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          Didn't receive a code?{" "}
          <Link
            to="/forgot-password"
            className="font-medium text-white hover:underline"
          >
            Try again
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default VerifyCode;
