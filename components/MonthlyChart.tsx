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
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,250,240,0.07)" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#6c6153"
              tick={{ fill: "#a89c8b" }}
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              stroke="#6c6153"
              tick={{ fill: "#a89c8b" }}
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,250,240,0.04)" }}
              contentStyle={{
                background: "#161310",
                border: "1px solid rgba(255,250,240,0.12)",
                borderRadius: 10,
                color: "#f1ece2",
              }}
              labelStyle={{ color: "#a89c8b" }}
            />
            <Legend wrapperStyle={{ color: "#a89c8b", fontSize: 12 }} />
            <Bar dataKey="ingresos" name="Ingresos" fill="#c9a35e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gastos" name="Gastos" fill="#b1604a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
