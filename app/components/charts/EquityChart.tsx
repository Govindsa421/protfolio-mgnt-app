import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ChartProps } from "@/app/types/dashboard";
import { JSX } from "react";

export function EquityChart({ data }: ChartProps): JSX.Element {
  return (
    <ResponsiveContainer width="100%" height="65%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" minTickGap={20} tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          formatter={(value: number, name: string) => [
            value.toFixed(2),
            name === "focused" ? "Focused" : "Benchmark",
          ]}
          labelFormatter={(label: string) => `Date: ${label}`}
        />
        <Line
          type="monotone"
          dataKey="focused"
          stroke="#059669"
          strokeWidth={2}
          dot={false}
          name="focused"
        />
        <Line
          type="monotone"
          dataKey="benchmark"
          stroke="#1d4ed8"
          strokeWidth={2}
          dot={false}
          name="benchmark"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
