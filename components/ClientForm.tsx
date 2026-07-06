"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { addClient } from "@/lib/firestore";

export default function ClientForm({ onAdded }: { onAdded: () => void }) {
  const [name, setName] = useState("");
  const [monthlyFee, setMonthlyFee] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fee = Number(monthlyFee);
    if (!name.trim() || !fee || fee <= 0) return;

    setSubmitting(true);
    try {
      await addClient({ name: name.trim(), monthlyFee: fee, notes: notes.trim(), active: true });
      setName("");
      setMonthlyFee("");
      setNotes("");
      onAdded();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="surface-card flex flex-wrap items-end gap-3 p-4">
      <div className="w-full sm:min-w-40 sm:flex-1">
        <label className="field-label">Nombre del cliente</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="field-input" />
      </div>
      <div className="w-full sm:w-36">
        <label className="field-label">Cuota mensual</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={monthlyFee}
          onChange={(e) => setMonthlyFee(e.target.value)}
          className="field-input"
        />
      </div>
      <div className="w-full sm:min-w-40 sm:flex-1">
        <label className="field-label">Notas (opcional)</label>
        <input value={notes} onChange={(e) => setNotes(e.target.value)} className="field-input" />
      </div>
      <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
        <Plus className="h-4 w-4" strokeWidth={2.5} />
        Agregar cliente
      </button>
    </form>
  );
}
