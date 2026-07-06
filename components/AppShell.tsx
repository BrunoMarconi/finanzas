"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div className="relative z-10 flex min-h-screen w-full flex-col lg:flex-row">
      <Sidebar />
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10">
        <div key={pathname} className="animate-in mx-auto w-full max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
