"use client";

import { useEffect, useMemo, useState } from "react";
import { LayoutDashboard } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import MonthPicker from "@/components/MonthPicker";
import SummaryCards from "@/components/SummaryCards";
import BudgetCards from "@/components/BudgetCards";
import MonthlyChart, { type MonthlyDataPoint } from "@/components/MonthlyChart";
import { currentMonthRef, formatMonthLabel, lastNMonths } from "@/lib/date-utils";
import { getAllExpenses, getAllIncome, getClients } from "@/lib/firestore";
import type { Client, Expense, Income } from "@/lib/types";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
}

function Dashboard() {
  const [monthRef, setMonthRef] = useState(currentMonthRef());
  const [income, setIncome] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [incomeData, expenseData, clientData] = await Promise.all([
        getAllIncome(),
        getAllExpenses(),
        getClients(),
      ]);
      setIncome(incomeData);
      setExpenses(expenseData);
      setClients(clientData);
      setLoading(false);
    })();
  }, []);

  const monthIncome = useMemo(
    () => income.filter((i) => i.date.startsWith(monthRef)),
    [income, monthRef]
  );
  const monthExpenses = useMemo(
    () => expenses.filter((e) => e.date.startsWith(monthRef)),
    [expenses, monthRef]
  );

  const totalIncome = monthIncome.reduce((sum, i) => sum + i.amount, 0);
  const totalExpenses = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const netAmount = totalIncome - totalExpenses;

  const pendingMaintenance = useMemo(() => {
    const activeClients = clients.filter((c) => c.active);
    const paidClientIds = new Set(
      income.filter((i) => i.type === "maintenance" && i.monthRef === monthRef).map((i) => i.clientId)
    );
    return activeClients.filter((c) => !paidClientIds.has(c.id)).length;
  }, [clients, income, monthRef]);

  const chartData: MonthlyDataPoint[] = useMemo(() => {
    const months = lastNMonths(12, monthRef);
    return months.map((m) => ({
      month: formatMonthLabel(m).slice(0, 3),
      ingresos: income.filter((i) => i.date.startsWith(m)).reduce((s, i) => s + i.amount, 0),
      gastos: expenses.filter((e) => e.date.startsWith(m)).reduce((s, e) => s + e.amount, 0),
    }));
  }, [income, expenses, monthRef]);

  if (loading) {
    return <p className="text-sm text-ink-muted">Cargando...</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
            style={{ background: "rgba(201, 163, 94, 0.12)" }}
          >
            <LayoutDashboard
              className="h-5 w-5"
              style={{ color: "var(--color-aura)" }}
              strokeWidth={2.25}
            />
          </div>
          <h2 className="font-serif text-2xl text-ink">Dashboard</h2>
        </div>
        <MonthPicker monthRef={monthRef} onChange={setMonthRef} />
      </div>
      <SummaryCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        pendingMaintenance={pendingMaintenance}
      />
      <div>
        <h3 className="mb-3 text-sm font-medium text-ink-muted">Últimos 12 meses</h3>
        <MonthlyChart data={chartData} />
      </div>
      <div>
        <h3 className="mb-3 text-sm font-medium text-ink-muted">
          Presupuesto del mes sobre el neto (50% inversión · 30% ahorro · 20% gasto libre)
        </h3>
        <BudgetCards monthRef={monthRef} netAmount={netAmount} />
      </div>
    </div>
  );
}
