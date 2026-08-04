import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

function Button({ children, className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`w-full rounded-lg bg-white py-3 font-semibold text-black transition hover:bg-neutral-200 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;