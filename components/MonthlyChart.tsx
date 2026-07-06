"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface MonthlyDataPoint {
  month: string;
  ingresos: number;
  gastos: number;
}

export default function MonthlyChart({ data }: { data: MonthlyDataPoint[] }) {
  return (
    <div className="surface-card animate-in stagger-4 h-80 w-full overflow-x-auto p-5">
      <div className="h-full min-w-140">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <defs>
              <linearGradient id="fillIngresos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2dd9a8" stopOpacity={1} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.7} />
              </linearGradient>
              <linearGradient id="fillGastos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fb7185" stopOpacity={1} />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity={0.7} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#5c6680"
              tick={{ fill: "#9aa4bd" }}
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              stroke="#5c6680"
              tick={{ fill: "#9aa4bd" }}
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              contentStyle={{
                background: "#0b0f1c",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                color: "#f4f6fb",
              }}
              labelStyle={{ color: "#9aa4bd" }}
            />
            <Legend wrapperStyle={{ color: "#9aa4bd", fontSize: 12 }} />
            <Bar dataKey="ingresos" name="Ingresos" fill="url(#fillIngresos)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="gastos" name="Gastos" fill="url(#fillGastos)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
