"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-ink-muted">
          <Sparkles
            className="h-6 w-6 animate-pulse"
            style={{ color: "var(--color-aura)" }}
            strokeWidth={2}
          />
          <p className="text-sm">Cargando...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
