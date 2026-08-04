import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

function Card({ children, className = "" }: CardProps) {
  return (
    <section
      className={`w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-8 shadow-lg ${className}`}
    >
      {children}
    </section>
  );
}

export default Card;