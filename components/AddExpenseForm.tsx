"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { addExpense } from "@/lib/firestore";
import { todayIso } from "@/lib/date-utils";
import { EXPENSE_CATEGORIES } from "@/lib/types";

export default function AddExpenseForm({ onAdded }: { onAdded: () => void }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(todayIso());
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(amount);
    if (!description.trim() || !parsedAmount || parsedAmount <= 0) return;

    setSubmitting(true);
    try {
      await addExpense({ description: description.trim(), amount: parsedAmount, category, date });
      setDescription("");
      setAmount("");
      setDate(todayIso());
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
          placeholder="Ej: Hosting Vercel"
          className="field-input"
        />
      </div>
      <div className="w-full sm:w-40">
        <label className="field-label">Categoría</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="field-input"
        >
          {EXPENSE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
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
      <button type="submit" disabled={submitting} className="btn-danger w-full sm:w-auto">
        <Plus className="h-4 w-4" strokeWidth={2.5} />
        Agregar
      </button>
    </form>
  );
}
