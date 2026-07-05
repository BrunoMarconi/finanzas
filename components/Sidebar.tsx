"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  RefreshCcw,
  Users,
  Receipt,
  LogOut,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/ventas", label: "Ventas", icon: TrendingUp },
  { href: "/mantenimientos", label: "Mantenimientos", icon: RefreshCcw },
  { href: "/clientes", label: "Clientes", icon: Users },
  { href: "/gastos", label: "Gastos", icon: Receipt },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <aside className="relative z-10 flex h-screen w-64 shrink-0 flex-col justify-between border-r border-border-subtle bg-base-elevated/60 p-5 backdrop-blur-xl">
      <div>
        <div className="mb-8 flex items-center gap-2.5 px-1">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ background: "linear-gradient(135deg, var(--color-aura), var(--color-aura-2))" }}
          >
            <Sparkles className="h-5 w-5 text-base" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-sm font-semibold leading-tight text-ink">Mis Finanzas</h1>
            <p className="text-[11px] text-ink-faint">Panel de control</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${active ? "nav-link-active" : ""}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="surface-card flex flex-col gap-3 p-3">
        <p className="truncate px-1 text-xs text-ink-muted">{user?.email}</p>
        <button onClick={() => logout()} className="btn-ghost w-full">
          <LogOut className="h-4 w-4" strokeWidth={2} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
