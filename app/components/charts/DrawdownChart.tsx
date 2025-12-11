import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { DrawdownChartProps } from "@/app/types/dashboard";
import { JSX } from "react";

export function DrawdownChart({ data }: DrawdownChartProps): JSX.Element {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <XAxis dataKey="date" hide />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          formatter={(value: number) => [`${value}%`, "Drawdown"]}
          labelFormatter={(label: string) => `Date: ${label}`}
        />
        <Area
          dataKey="drawdown"
          stroke="#f87171"
          fill="#fecaca"
          strokeWidth={1}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
