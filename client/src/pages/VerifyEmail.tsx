import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


const verifySchema = z.object({
  code: z
    .string()
    .length(6, "Verification code must be 6 digits"),
});


type VerifyFormData = z.infer<typeof verifySchema>;


function VerifyEmail() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyFormData>({
    resolver: zodResolver(verifySchema),
  });


  function onSubmit(data: VerifyFormData) {
    console.log(data);
  }


  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
      <section className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-8">

        <h1 className="text-3xl font-bold">
          Verify Email
        </h1>

        <p className="mt-2 text-neutral-400">
          Enter the 6 digit code sent to your email.
        </p>


        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-4"
        >

          <div>
            <label className="text-sm text-neutral-300">
              Verification Code
            </label>

            <input
              {...register("code")}
              type="text"
              maxLength={6}
              placeholder="123456"
              className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-center text-xl tracking-widest text-white outline-none"
            />


            {errors.code && (
              <p className="mt-1 text-sm text-red-400">
                {errors.code.message}
              </p>
            )}

          </div>


          <button
            type="submit"
            className="w-full rounded-lg bg-white py-3 font-semibold text-black hover:bg-neutral-200"
          >
            Verify Email
          </button>


        </form>


        <button
          className="mt-4 w-full text-sm text-neutral-400 hover:text-white"
        >
          Resend Code
        </button>


      </section>
    </main>
  );
}


export default VerifyEmail;