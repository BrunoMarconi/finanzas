"use client";

import { useCallback, useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import AddIncomeForm from "@/components/AddIncomeForm";
import IncomeList from "@/components/IncomeList";
import { deleteIncome, getClients, getIncomeByType } from "@/lib/firestore";
import type { Client, Income } from "@/lib/types";

export default function VentasPage() {
  return (
    <ProtectedRoute>
      <Ventas />
    </ProtectedRoute>
  );
}

function Ventas() {
  const [sales, setSales] = useState<Income[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const [salesData, clientData] = await Promise.all([getIncomeByType("sale"), getClients()]);
    setSales(salesData);
    setClients(clientData);
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    load();
  }, [load]);

  const handleDelete = async (id: string) => {
    await deleteIncome(id);
    load();
  };

  const total = sales.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ background: "rgba(45, 217, 168, 0.12)" }}
          >
            <TrendingUp className="h-5 w-5" style={{ color: "var(--color-aura)" }} strokeWidth={2.25} />
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Ventas</h2>
        </div>
        <p className="text-sm text-ink-muted">
          Total histórico:{" "}
          <span className="tabular font-semibold" style={{ color: "var(--color-aura)" }}>
            {total.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}
          </span>
        </p>
      </div>
      <AddIncomeForm clients={clients} onAdded={load} />
      {loading ? (
        <p className="text-sm text-ink-muted">Cargando...</p>
      ) : (
        <IncomeList income={sales} clients={clients} onDelete={handleDelete} />
      )}
    </div>
  );
}
