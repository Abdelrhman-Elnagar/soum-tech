
import type { ReactNode } from "react";

import { WebsiteLayout } from "@/features/website/shared/website-layout";

type WebsiteRootLayoutProps = {
  children: ReactNode;
};

export default function WebsiteRootLayout({
  children,
}: WebsiteRootLayoutProps) {
  return <WebsiteLayout>{children}</WebsiteLayout>;
}
