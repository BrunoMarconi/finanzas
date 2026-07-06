"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCcw, Undo2 } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import MonthPicker from "@/components/MonthPicker";
import IncomeList from "@/components/IncomeList";
import { currentMonthRef, todayIso } from "@/lib/date-utils";
import { addIncome, deleteIncome, getClients, getIncomeByType } from "@/lib/firestore";
import type { Client, Income } from "@/lib/types";

export default function MantenimientosPage() {
  return (
    <ProtectedRoute>
      <Mantenimientos />
    </ProtectedRoute>
  );
}

function formatCurrency(value: number) {
  return value.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}

function Mantenimientos() {
  const [monthRef, setMonthRef] = useState(currentMonthRef());
  const [clients, setClients] = useState<Client[]>([]);
  const [maintenance, setMaintenance] = useState<Income[]>([]);
  const [loading, setLoading] = useState(true);
  const [markingId, setMarkingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const [clientData, maintenanceData] = await Promise.all([
      getClients(),
      getIncomeByType("maintenance"),
    ]);
    setClients(clientData);
    setMaintenance(maintenanceData);
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    load();
  }, [load]);

  const paidByClientId = useMemo(() => {
    const map = new Map<string, Income>();
    maintenance
      .filter((m) => m.monthRef === monthRef)
      .forEach((m) => {
        if (m.clientId) map.set(m.clientId, m);
      });
    return map;
  }, [maintenance, monthRef]);

  const activeClients = clients.filter((c) => c.active);

  const markAsPaid = async (client: Client) => {
    setMarkingId(client.id);
    try {
      await addIncome({
        type: "maintenance",
        clientId: client.id,
        description: `Mantenimiento ${client.name}`,
        amount: client.monthlyFee,
        date: todayIso(),
        monthRef,
      });
      await load();
    } finally {
      setMarkingId(null);
    }
  };

  const unmark = async (incomeId: string) => {
    await deleteIncome(incomeId);
    load();
  };

  const handleDeleteHistory = async (id: string) => {
    await deleteIncome(id);
    load();
  };

  const totalPaid = activeClients.reduce((sum, c) => {
    const paid = paidByClientId.get(c.id);
    return sum + (paid ? paid.amount : 0);
  }, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ background: "rgba(45, 217, 168, 0.12)" }}
          >
            <RefreshCcw className="h-5 w-5" style={{ color: "var(--color-aura)" }} strokeWidth={2.25} />
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Mantenimientos</h2>
        </div>
        <MonthPicker monthRef={monthRef} onChange={setMonthRef} />
      </div>

      {loading ? (
        <p className="text-sm text-ink-muted">Cargando...</p>
      ) : activeClients.length === 0 ? (
        <p className="surface-card p-6 text-sm text-ink-faint">
          Todavía no tenés clientes activos. Agregalos en la sección Clientes.
        </p>
      ) : (
        <>
          <p className="text-sm text-ink-muted">
            Cobrado este mes:{" "}
            <span className="tabular font-semibold" style={{ color: "var(--color-aura)" }}>
              {formatCurrency(totalPaid)}
            </span>
          </p>
          <div className="table-shell">
            <table className="w-full min-w-140 text-left text-sm">
              <thead className="bg-base-elevated/80 text-ink-faint">
                <tr>
                  <th className="px-4 py-3 font-medium">Cliente</th>
                  <th className="px-4 py-3 font-medium">Cuota</th>
                  <th className="px-4 py-3 font-medium">Estado</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {activeClients.map((c, index) => {
                  const paid = paidByClientId.get(c.id);
                  return (
                    <tr
                      key={c.id}
                      className="table-row animate-in"
                      style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
                    >
                      <td className="px-4 py-3 text-ink">{c.name}</td>
                      <td className="tabular px-4 py-3 text-ink-muted">
                        {formatCurrency(c.monthlyFee)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`badge ${
                            paid ? "bg-aura/15 text-aura" : "bg-warning/15 text-warning"
                          }`}
                        >
                          {paid ? "Pagado" : "Pendiente"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {paid ? (
                          <button
                            onClick={() => unmark(paid.id)}
                            className="icon-action hover:bg-white/10 hover:text-ink"
                            aria-label="Deshacer"
                          >
                            <Undo2 className="h-4 w-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => markAsPaid(c)}
                            disabled={markingId === c.id}
                            className="btn-primary py-1.5 text-xs"
                          >
                            Marcar como pagado
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-medium text-ink-muted">Historial de mantenimientos</h3>
            <IncomeList income={maintenance} clients={clients} onDelete={handleDeleteHistory} />
          </div>
        </>
      )}
    </div>
  );
}
