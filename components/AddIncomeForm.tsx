"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { addIncome } from "@/lib/firestore";
import { todayIso } from "@/lib/date-utils";
import type { Client } from "@/lib/types";

interface Props {
  clients: Client[];
  onAdded: () => void;
}

export default function AddIncomeForm({ clients, onAdded }: Props) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayIso());
  const [clientId, setClientId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(amount);
    if (!description.trim() || !parsedAmount || parsedAmount <= 0) return;

    setSubmitting(true);
    try {
      await addIncome({
        type: "sale",
        description: description.trim(),
        amount: parsedAmount,
        date,
        monthRef: date.slice(0, 7),
        ...(clientId ? { clientId } : {}),
      });
      setDescription("");
      setAmount("");
      setDate(todayIso());
      setClientId("");
      onAdded();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="surface-card flex flex-wrap items-end gap-3 p-4">
      <div className="w-full sm:min-w-40 sm:flex-1">
        <label className="field-label">Descripción</label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ej: Web para cliente X"
          className="field-input"
        />
      </div>
      <div className="w-full sm:w-32">
        <label className="field-label">Monto</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="field-input"
        />
      </div>
      <div className="w-full sm:w-40">
        <label className="field-label">Fecha</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="field-input"
        />
      </div>
      <div className="w-full sm:w-44">
        <label className="field-label">Cliente (opcional)</label>
        <select
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
          className="field-input"
        >
          <option value="">-</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
        <Plus className="h-4 w-4" strokeWidth={2.5} />
        Agregar
      </button>
    </form>
  );
}
