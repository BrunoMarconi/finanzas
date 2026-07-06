"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  TrendingUp,
  RefreshCcw,
  Users,
  Receipt,
  LogOut,
  Sparkles,
  Menu,
  X,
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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border-subtle bg-base-elevated/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: "linear-gradient(135deg, var(--color-aura), var(--color-aura-2))" }}
          >
            <Sparkles className="h-4 w-4 text-base" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold text-ink">Mis Finanzas</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="icon-action h-10 w-10 hover:text-ink"
          aria-label="Abrir menú"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 max-w-[80vw] shrink-0 flex-col justify-between border-r border-border-subtle bg-base-elevated/95 p-5 backdrop-blur-xl transition-transform duration-300 lg:sticky lg:top-0 lg:z-10 lg:w-64 lg:max-w-none lg:translate-x-0 lg:bg-base-elevated/60 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="mb-8 flex items-center justify-between px-1">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  background: "linear-gradient(135deg, var(--color-aura), var(--color-aura-2))",
                }}
              >
                <Sparkles className="h-5 w-5 text-base" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-sm font-semibold leading-tight text-ink">Mis Finanzas</h1>
                <p className="text-[11px] text-ink-faint">Panel de control</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="icon-action hover:text-ink lg:hidden"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" />
            </button>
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
    </>
  );
}
