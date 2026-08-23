import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { registerUser } from "../api/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import AuthLayout from "../layouts/AuthLayout";

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    email: z.string().email("Enter a valid email."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterFormData) {
    try {
      const response = await registerUser({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
      });

      sessionStorage.setItem("verifyEmail", response.user.email);
      alert(response.message || "Registration successful.");
      navigate("/verify-email");
    } catch (error: any) {
      alert(error.response?.data?.message || "Registration failed. Please try again.");
    }
  }

  return (
    <AuthLayout>
      <Card>
        <h1 className="text-3xl font-bold text-white">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Join with your email and password.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-slate-300">Full name</label>
            <Input {...register("name")} type="text" placeholder="Jane Doe" />
            {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
          </div>

          <div>
            <label className="text-sm text-slate-300">Email</label>
            <Input {...register("email")} type="email" placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-sm text-slate-300">Password</label>
            <Input {...register("password")} type="password" placeholder="••••••••" />
            {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>}
          </div>

          <div>
            <label className="text-sm text-slate-300">Confirm password</label>
            <Input {...register("confirmPassword")} type="password" placeholder="Re-enter password" />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-400">{errors.confirmPassword.message}</p>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account? {" "}
          <Link to="/login" className="font-medium text-white hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </AuthLayout>
  );
}

export default Register;
