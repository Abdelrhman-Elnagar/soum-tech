import type { ReactNode } from "react";

import { WebsiteHeader } from "./website-header";
import { WebsiteFooter } from "./website-footer";

type WebsiteLayoutProps = {
  children: ReactNode;
};

export function WebsiteLayout({ children }: WebsiteLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#171D5B]">
      <WebsiteHeader />

      <main className="relative z-0 flex-1 overflow-hidden rounded-t-[28px] bg-white pb-10">
        {children}
      </main>

      <WebsiteFooter />
    </div>
  );
}