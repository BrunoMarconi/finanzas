"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatMonthLabel, shiftMonth } from "@/lib/date-utils";

interface Props {
  monthRef: string;
  onChange: (monthRef: string) => void;
}

export default function MonthPicker({ monthRef, onChange }: Props) {
  return (
    <div className="surface-card flex items-center gap-1 p-1">
      <button
        onClick={() => onChange(shiftMonth(monthRef, -1))}
        className="icon-action hover:text-ink"
        aria-label="Mes anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <span className="min-w-36 text-center text-sm font-medium capitalize text-ink">
        {formatMonthLabel(monthRef)}
      </span>
      <button
        onClick={() => onChange(shiftMonth(monthRef, 1))}
        className="icon-action hover:text-ink"
        aria-label="Mes siguiente"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
