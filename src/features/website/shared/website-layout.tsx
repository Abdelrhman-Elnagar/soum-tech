
import type { ReactNode } from "react";

import { WebsiteHeader } from "./website-header";
import { WebsiteFooter } from "./website-footer";

type WebsiteLayoutProps = {
  children: ReactNode;
};

export function WebsiteLayout({ children }: WebsiteLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <WebsiteHeader />

      <main className="flex-1">{children}</main>

      <WebsiteFooter />

    </div>
  );
}
