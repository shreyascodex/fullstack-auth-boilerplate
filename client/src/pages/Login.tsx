import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { loginUser } from "../api/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../layouts/AuthLayout";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type LoginFormData = z.infer<typeof loginSchema>;

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    try {
      const response = await loginUser({
        email: data.email.trim().toLowerCase(),
        password: data.password,
      });

      login(response.user, response.token);
      navigate("/dashboard");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed. Please try again.");
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold text-white">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-400">Sign in to continue to your dashboard.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-slate-300">Email</label>
            <Input {...register("email")} type="email" placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between gap-3">
              <label className="text-sm text-slate-300">Password</label>
              <Link to="/forgot-password" className="text-sm text-slate-400 transition hover:text-white">
                Forgot password?
              </Link>
            </div>
            <Input {...register("password")} type="password" placeholder="••••••••" />
            {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Need an account? {" "}
          <Link to="/register" className="font-medium text-white hover:underline">
            Create one
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default Login;
