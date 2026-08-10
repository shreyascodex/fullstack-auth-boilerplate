import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { login } = useAuth();

  async function onSubmit(data: LoginFormData) {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      });

      console.log(response);

      // Save JWT
      localStorage.setItem("token", response.token);

      // Update AuthContext
      login(response.user);

      alert("Login successful!");
    } catch (error: any) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Login failed"
      );
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold">
          Login
        </h1>

        <p className="mt-2 text-neutral-400">
          Login to your account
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

          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm text-neutral-300">
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-sm text-neutral-400 hover:text-white transition"
              >
                Forgot password?
              </Link>
            </div>

            <Input
              {...register("password")}
              type="password"
              placeholder="Enter your password"
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button type="submit">
            Login
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          New here?{" "}
          <Link
            to="/register"
            className="font-medium text-white hover:underline"
          >
            Create an account
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default Login;
