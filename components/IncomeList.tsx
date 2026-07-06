"use client";

import { Trash2 } from "lucide-react";
import type { Client, Income } from "@/lib/types";

interface Props {
  income: Income[];
  clients: Client[];
  onDelete: (id: string) => void;
}

function formatCurrency(value: number) {
  return value.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}

export default function IncomeList({ income, clients, onDelete }: Props) {
  const clientName = (id?: string) => clients.find((c) => c.id === id)?.name ?? "-";

  if (income.length === 0) {
    return <p className="surface-card p-6 text-sm text-ink-faint">Todavía no hay registros.</p>;
  }

  return (
    <div className="table-shell">
      <table className="w-full min-w-160 text-left text-sm">
        <thead className="bg-base-elevated/80 text-ink-faint">
          <tr>
            <th className="px-4 py-3 font-medium">Fecha</th>
            <th className="px-4 py-3 font-medium">Descripción</th>
            <th className="px-4 py-3 font-medium">Cliente</th>
            <th className="px-4 py-3 font-medium">Monto</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {income.map((item, index) => (
            <tr
              key={item.id}
              className="table-row animate-in"
              style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
            >
              <td className="px-4 py-3 text-ink-muted">{item.date}</td>
              <td className="px-4 py-3 text-ink">{item.description}</td>
              <td className="px-4 py-3 text-ink-muted">{clientName(item.clientId)}</td>
              <td className="tabular px-4 py-3 font-medium" style={{ color: "var(--color-aura)" }}>
                {formatCurrency(item.amount)}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => onDelete(item.id)}
                  className="icon-action"
                  aria-label="Eliminar"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
