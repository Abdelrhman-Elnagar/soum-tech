
import Image from "next/image";
import type { ReactNode } from "react";

import authBackground from "@/assets/images/auth/auth-background.png";
import { AuthHeader } from "./auth-header";
import { AuthFooter } from "./auth-footer";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950">
      {/* Background image */}
      <Image
        src={authBackground}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-slate-950/65" />

      <AuthHeader />

      {/* Page-specific authentication content */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        {children}
      </main>

      <AuthFooter />
    </div>
  );
}
