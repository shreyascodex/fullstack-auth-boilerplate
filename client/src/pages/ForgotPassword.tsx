import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

import { forgotPassword } from "../api/auth";

const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

type ForgotPasswordFormData =
  z.infer<typeof forgotPasswordSchema>;

function ForgotPassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(data: ForgotPasswordFormData) {
    try {
      const response = await forgotPassword({
        email: data.email.trim().toLowerCase(),
      });

      console.log(response);

      // Save email for the verification page
      sessionStorage.setItem(
        "resetEmail",
        data.email.trim().toLowerCase()
      );

      alert(
        response.message ||
          "Verification code sent successfully."
      );

      // Go to verification page
      navigate("/verify-code");
    } catch (error: any) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Unable to send verification code."
      );
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold">
          Forgot Password
        </h1>

        <p className="mt-2 text-neutral-400">
          Enter your email to reset your password.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="text-sm text-neutral-300">
              Email
            </label>

            <Input
              {...register("email")}
              type="email"
              placeholder="Enter your email"
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <Button type="submit">
            Send Verification Code
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          Remember your password?{" "}
          <Link
            to="/login"
            className="font-medium text-white hover:underline"
          >
            Sign in
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default ForgotPassword;