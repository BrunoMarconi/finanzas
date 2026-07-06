"use client";

import { useEffect, useState } from "react";
import { LineChart, Minus, PiggyBank, Plus, Wallet } from "lucide-react";
import { adjustBudgetCategory, getBudgetAdjustment } from "@/lib/firestore";
import { BUDGET_SPLIT, type BudgetAdjustment, type BudgetCategory } from "@/lib/types";

interface Props {
  monthRef: string;
  netAmount: number;
}

function formatCurrency(value: number) {
  return value.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}

const CATEGORIES: {
  key: BudgetCategory;
  label: string;
  icon: typeof PiggyBank;
  color: string;
  bg: string;
}[] = [
  {
    key: "savings",
    label: "Ahorro",
    icon: PiggyBank,
    color: "var(--color-aura)",
    bg: "rgba(201, 163, 94, 0.12)",
  },
  {
    key: "investment",
    label: "Inversión",
    icon: LineChart,
    color: "var(--color-plum)",
    bg: "rgba(147, 103, 122, 0.12)",
  },
  {
    key: "spending",
    label: "Gasto libre",
    icon: Wallet,
    color: "var(--color-warning)",
    bg: "rgba(192, 138, 62, 0.12)",
  },
];

export default function BudgetCards({ monthRef, netAmount }: Props) {
  const netBase = Math.max(0, netAmount);
  const [adjustment, setAdjustment] = useState<BudgetAdjustment>({
    monthRef,
    savings: 0,
    investment: 0,
    spending: 0,
  });
  const [amounts, setAmounts] = useState<Record<BudgetCategory, string>>({
    savings: "",
    investment: "",
    spending: "",
  });
  const [savingKey, setSavingKey] = useState<BudgetCategory | null>(null);

  useEffect(() => {
    let active = true;
    getBudgetAdjustment(monthRef).then((data) => {
      if (active) setAdjustment(data);
    });
    return () => {
      active = false;
    };
  }, [monthRef]);

  const handleAdjust = async (category: BudgetCategory, sign: 1 | -1) => {
    const raw = Number(amounts[category]);
    if (!raw || raw <= 0) return;

    setSavingKey(category);
    try {
      const delta = raw * sign;
      await adjustBudgetCategory(monthRef, category, delta);
      setAdjustment((prev) => ({ ...prev, [category]: prev[category] + delta }));
      setAmounts((prev) => ({ ...prev, [category]: "" }));
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {CATEGORIES.map((cat, index) => {
        const Icon = cat.icon;
        const base = netBase * BUDGET_SPLIT[cat.key];
        const delta = adjustment[cat.key];
        const total = Math.max(0, base + delta);

        return (
          <div key={cat.key} className={`surface-card animate-in stagger-${index + 1} p-5`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-ink-muted">{cat.label}</p>
                <p className="text-[11px] text-ink-faint">
                  {Math.round(BUDGET_SPLIT[cat.key] * 100)}% del neto
                </p>
              </div>
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ background: cat.bg }}
              >
                <Icon className="h-4 w-4" style={{ color: cat.color }} strokeWidth={2.25} />
              </div>
            </div>

            <p className="tabular mt-3 text-2xl font-semibold text-ink">{formatCurrency(total)}</p>

            {delta !== 0 && (
              <p className="tabular mt-1 text-[11px] text-ink-faint">
                Base {formatCurrency(base)} {delta > 0 ? "+" : "−"} {formatCurrency(Math.abs(delta))}{" "}
                ajuste
              </p>
            )}

            <div className="mt-4 flex items-center gap-2">
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Monto"
                value={amounts[cat.key]}
                onChange={(e) =>
                  setAmounts((prev) => ({ ...prev, [cat.key]: e.target.value }))
                }
                className="field-input flex-1 py-1.5 text-xs"
              />
              <button
                onClick={() => handleAdjust(cat.key, 1)}
                disabled={savingKey === cat.key}
                className="icon-action hover:bg-aura/10 hover:text-aura"
                aria-label={`Agregar a ${cat.label}`}
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleAdjust(cat.key, -1)}
                disabled={savingKey === cat.key}
                className="icon-action"
                aria-label={`Quitar de ${cat.label}`}
              >
                <Minus className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
