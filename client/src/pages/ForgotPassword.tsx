import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email("Enter a valid email"),
});


type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;


function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });


  function onSubmit(data: ForgotPasswordFormData) {
    console.log(data);
  }


  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
      <section className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-8">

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


            <input
              {...register("email")}
              type="email"
              placeholder="Enter your email"
              className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white outline-none"
            />


            {errors.email && (
              <p className="mt-1 text-sm text-red-400">
                {errors.email.message}
              </p>
            )}

          </div>


          <button
            type="submit"
            className="w-full rounded-lg bg-white py-3 font-semibold text-black hover:bg-neutral-200"
          >
            Send Reset Link
          </button>


        </form>


      </section>
    </main>
  );
}


export default ForgotPassword;