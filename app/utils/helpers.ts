import { EquityRow, DrawdownRow } from "@/app/types/dashboard";

export function calcDrawdown(rows: EquityRow[]): DrawdownRow[] {
  let peak = -Infinity;
  return rows.map((r) => {
    const v = r.focused;
    if (v > peak) peak = v;
    const dd = ((v - peak) / peak) * 100;
    return { date: r.date, drawdown: +dd.toFixed(2) };
  });
}

export function isoDate(d: Date | string): string | null {
  const dt = typeof d === "string" ? new Date(d) : d;
  if (!(dt instanceof Date) || isNaN(dt.getTime())) return null;
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const day = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isValidEquityRow(row: any): row is EquityRow {
  return (
    row &&
    typeof row.date === "string" &&
    Number.isFinite(row.focused) &&
    Number.isFinite(row.benchmark)
  );
}
