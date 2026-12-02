
import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function AuthCard({
  title,
  description,
  children,
  className = "",
}: AuthCardProps) {
  return (
    <section
      className={`w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8 ${className}`}
    >
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-[#000000]">
          {title}
        </h1>

        {description && (
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}
