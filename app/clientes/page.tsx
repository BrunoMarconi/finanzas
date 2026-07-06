"use client";

import { useCallback, useEffect, useState } from "react";
import { Trash2, Users } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import ClientForm from "@/components/ClientForm";
import { deleteClient, getClients, updateClient } from "@/lib/firestore";
import type { Client } from "@/lib/types";

export default function ClientesPage() {
  return (
    <ProtectedRoute>
      <Clientes />
    </ProtectedRoute>
  );
}

function formatCurrency(value: number) {
  return value.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}

function Clientes() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setClients(await getClients());
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    load();
  }, [load]);

  const toggleActive = async (client: Client) => {
    await updateClient(client.id, { active: !client.active });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar este cliente? También se pierde su historial de referencia.")) return;
    await deleteClient(id);
    load();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ background: "rgba(167, 139, 250, 0.14)" }}
        >
          <Users className="h-5 w-5" style={{ color: "var(--color-violet)" }} strokeWidth={2.25} />
        </div>
        <h2 className="text-xl font-semibold tracking-tight text-ink">Clientes</h2>
      </div>
      <ClientForm onAdded={load} />
      {loading ? (
        <p className="text-sm text-ink-muted">Cargando...</p>
      ) : clients.length === 0 ? (
        <p className="surface-card p-6 text-sm text-ink-faint">Todavía no cargaste clientes.</p>
      ) : (
        <div className="table-shell">
          <table className="w-full min-w-160 text-left text-sm">
            <thead className="bg-base-elevated/80 text-ink-faint">
              <tr>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Cuota mensual</th>
                <th className="px-4 py-3 font-medium">Notas</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c, index) => (
                <tr
                  key={c.id}
                  className="table-row animate-in"
                  style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
                >
                  <td className="px-4 py-3 text-ink">{c.name}</td>
                  <td className="tabular px-4 py-3 text-ink-muted">{formatCurrency(c.monthlyFee)}</td>
                  <td className="px-4 py-3 text-ink-faint">{c.notes || "-"}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleActive(c)}
                      className={`badge transition-transform active:scale-90 ${
                        c.active
                          ? "bg-aura/15 text-aura"
                          : "bg-white/5 text-ink-faint"
                      }`}
                    >
                      {c.active ? "Activo" : "Inactivo"}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDelete(c.id)}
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
      )}
    </div>
  );
}
