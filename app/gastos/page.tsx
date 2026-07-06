"use client";

import { useCallback, useEffect, useState } from "react";
import { Receipt } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import AddExpenseForm from "@/components/AddExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import { deleteExpense, getAllExpenses } from "@/lib/firestore";
import type { Expense } from "@/lib/types";

export default function GastosPage() {
  return (
    <ProtectedRoute>
      <Gastos />
    </ProtectedRoute>
  );
}

function Gastos() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setExpenses(await getAllExpenses());
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    load();
  }, [load]);

  const handleDelete = async (id: string) => {
    await deleteExpense(id);
    load();
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ background: "rgba(251, 113, 133, 0.12)" }}
          >
            <Receipt className="h-5 w-5" style={{ color: "var(--color-danger)" }} strokeWidth={2.25} />
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Gastos</h2>
        </div>
        <p className="text-sm text-ink-muted">
          Total histórico:{" "}
          <span className="tabular font-semibold" style={{ color: "var(--color-danger)" }}>
            {total.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}
          </span>
        </p>
      </div>
      <AddExpenseForm onAdded={load} />
      {loading ? (
        <p className="text-sm text-ink-muted">Cargando...</p>
      ) : (
        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      )}
    </div>
  );
}
