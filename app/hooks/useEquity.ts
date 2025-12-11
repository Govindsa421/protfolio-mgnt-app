import { useState, useEffect } from "react";
import { EquityRow, ApiResponse } from "@/app/types/dashboard";
import { isoDate, isValidEquityRow } from "@/app/utils/helpers";

export function useEquityData() {
  const [rows, setRows] = useState<EquityRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        const response = await fetch("/api/equity");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: EquityRow[] | ApiResponse = await response.json();

        if ("error" in data) {
          throw new Error(data.error || "Unknown API error");
        }

        const clean: EquityRow[] = (data as EquityRow[])
          .map((r): EquityRow | null => {
            const normalizedDate = isoDate(r.date);
            if (!normalizedDate) return null;

            return {
              date: normalizedDate,
              focused: Number(r.focused),
              benchmark: Number(r.benchmark),
            };
          })
          .filter((r): r is EquityRow => r !== null && isValidEquityRow(r))
          .sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          );

        setRows(clean);
        setError(null);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Unknown error occurred";
        console.error("Fetch error:", err);
        setError(errorMessage);
        setRows([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { rows, loading, error };
}
