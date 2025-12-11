import { useState, useEffect, useMemo } from "react";
import { EquityRow } from "@/app/types/dashboard";

export function useDateFilter(rows: EquityRow[]) {
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  useEffect(() => {
    if (rows.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStartDate(rows[0].date);
      setEndDate(rows[rows.length - 1].date);
    }
  }, [rows]);

  const filteredRows = useMemo((): EquityRow[] => {
    if (!rows.length) return [];

    const s = startDate || rows[0].date;
    const e = endDate || rows[rows.length - 1].date;
    const sTime = new Date(s).getTime();
    const eTime = new Date(e).getTime();

    return rows.filter((r) => {
      const t = new Date(r.date).getTime();
      return t >= sTime && t <= eTime;
    });
  }, [rows, startDate, endDate]);

  const resetFilters = (): void => {
    if (rows.length > 0) {
      setStartDate(rows[0].date);
      setEndDate(rows[rows.length - 1].date);
    }
  };

  return {
    startDate,
    endDate,
    filteredRows,
    setStartDate,
    setEndDate,
    resetFilters,
  };
}
