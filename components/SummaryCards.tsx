import { ArrowDownRight, ArrowUpRight, Scale, Wrench } from "lucide-react";

interface Props {
  totalIncome: number;
  totalExpenses: number;
  pendingMaintenance: number;
}

function formatCurrency(value: number) {
  return value.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}

export default function SummaryCards({ totalIncome, totalExpenses, pendingMaintenance }: Props) {
  const net = totalIncome - totalExpenses;
  const netPositive = net >= 0;

  const cards = [
    {
      label: "Ingresos",
      value: formatCurrency(totalIncome),
      icon: ArrowUpRight,
      tone: "aura" as const,
    },
    {
      label: "Gastos",
      value: formatCurrency(totalExpenses),
      icon: ArrowDownRight,
      tone: "danger" as const,
    },
    {
      label: "Balance neto",
      value: formatCurrency(net),
      icon: Scale,
      tone: netPositive ? ("aura" as const) : ("danger" as const),
    },
    {
      label: "Mantenimientos pendientes",
      value: String(pendingMaintenance),
      icon: Wrench,
      tone: pendingMaintenance > 0 ? ("warning" as const) : ("aura" as const),
    },
  ];

  const toneStyles = {
    aura: { color: "var(--color-aura)", bg: "rgba(45, 217, 168, 0.12)" },
    danger: { color: "var(--color-danger)", bg: "rgba(251, 113, 133, 0.12)" },
    warning: { color: "var(--color-warning)", bg: "rgba(251, 191, 36, 0.12)" },
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const tone = toneStyles[card.tone];
        return (
          <div
            key={card.label}
            className={`surface-card animate-in stagger-${index + 1} p-5 transition-transform duration-200 hover:-translate-y-0.5`}
          >
            <div className="flex items-start justify-between">
              <p className="text-xs text-ink-muted">{card.label}</p>
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ background: tone.bg }}
              >
                <Icon className="h-4 w-4" style={{ color: tone.color }} strokeWidth={2.25} />
              </div>
            </div>
            <p className="tabular mt-3 text-2xl font-semibold text-ink">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
}
