
import type { ReactNode } from "react";
import { AuthLayout } from "@/features/authentication/shared/components/auth-layout";

type LayoutProps = {
  children: ReactNode;
};

export default function AuthenticationLayout({ children }: LayoutProps) {
  return <AuthLayout>{children}</AuthLayout>;
}
