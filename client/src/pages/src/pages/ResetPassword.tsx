import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z
      .string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );


type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;


function ResetPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });


  function onSubmit(data: ResetPasswordFormData) {
    console.log(data);
  }


  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
      <section className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-8">

        <h1 className="text-3xl font-bold">
          Reset Password
        </h1>


        <p className="mt-2 text-neutral-400">
          Create your new password.
        </p>


        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-4"
        >

          <div>
            <label className="text-sm text-neutral-300">
              New Password
            </label>

            <input
              {...register("password")}
              type="password"
              placeholder="Create new password"
              className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white outline-none"
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>


          <div>
            <label className="text-sm text-neutral-300">
              Confirm Password
            </label>

            <input
              {...register("confirmPassword")}
              type="password"
              placeholder="Confirm new password"
              className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white outline-none"
            />

            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>


          <button
            type="submit"
            className="w-full rounded-lg bg-white py-3 font-semibold text-black hover:bg-neutral-200"
          >
            Update Password
          </button>


        </form>

      </section>
    </main>
  );
}


export default ResetPassword;