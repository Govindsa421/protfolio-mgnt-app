/* eslint-disable @typescript-eslint/no-explicit-any */
import * as XLSX from "xlsx";
import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

// Types
interface RawExcelRow {
  [key: string]: any;
}

interface ProcessedRow {
  date: string;
  focused: number;
  benchmark: number;
}

interface ApiResponse {
  error?: string;
  details?: string;
}

// Helper function to find column key
function findColumnKey(keys: string[], patterns: string[]): string | undefined {
  return keys.find((key) =>
    patterns.some(
      (pattern) =>
        key.toLowerCase().includes(pattern.toLowerCase()) || key === pattern
    )
  );
}

// Helper function to parse date
function parseDate(dateVal: any): Date | null {
  if (!dateVal) return null;

  if (dateVal instanceof Date) {
    return dateVal;
  }

  const parsedDate = new Date(dateVal);
  return isNaN(parsedDate.getTime()) ? null : parsedDate;
}

// Helper function to parse number
function parseNumber(value: any): number {
  const num = Number(value);
  return isNaN(num) ? 0 : num;
}

export async function GET(
  request: NextRequest
): Promise<NextResponse<ProcessedRow[] | ApiResponse>> {
  try {
    const filePath = path.join(process.cwd(), "public", "equity.xlsx");

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.error("File not found at:", filePath);
      return NextResponse.json(
        { error: "Excel file not found" } as ApiResponse,
        { status: 404 }
      );
    }

    // Read and parse Excel file
    const buffer: Buffer = fs.readFileSync(filePath);
    const workbook: XLSX.WorkBook = XLSX.read(buffer, {
      type: "buffer",
      cellDates: true,
    });

    const sheet: XLSX.WorkSheet = workbook.Sheets[workbook.SheetNames[0]];
    const raw: RawExcelRow[] = XLSX.utils.sheet_to_json(sheet, {
      defval: null,
      raw: false,
    });

    // Debug logging
    console.log("=== DEBUGGING INFO ===");
    console.log("Total rows:", raw.length);

    if (raw.length > 0) {
      console.log("Available columns:", Object.keys(raw[0]));
      console.log("Sample row:", raw[0]);
    }

    // Process rows
    const rows: ProcessedRow[] = raw
      .map((r: RawExcelRow, index: number): ProcessedRow | null => {
        const keys: string[] = Object.keys(r);

        // Find column keys using patterns
        const dateKey: string =
          findColumnKey(keys, ["date", "Date", "DATE", "d", "D"]) || keys[0];

        const focusedKey: string =
          findColumnKey(keys, [
            "focus",
            "focused",
            "Focused",
            "FOCUS",
            "equity",
            "value",
          ]) || keys[1];

        const benchmarkKey: string =
          findColumnKey(keys, [
            "bench",
            "benchmark",
            "Benchmark",
            "bmk",
            "BMK",
            "index",
          ]) || keys[2];

        console.log(
          `Row ${index}: Using columns - Date: ${dateKey}, Focused: ${focusedKey}, Benchmark: ${benchmarkKey}`
        );

        // Parse date
        const date: Date | null = parseDate(r[dateKey]);
        if (!date) {
          console.log(`Invalid date at row ${index}:`, r[dateKey]);
          return null;
        }

        // Parse numbers
        const focused: number = parseNumber(r[focusedKey]);
        const benchmark: number = parseNumber(r[benchmarkKey]);

        return {
          date: date.toISOString().slice(0, 10),
          focused: +focused.toFixed(2),
          benchmark: +benchmark.toFixed(2),
        };
      })
      .filter((row): row is ProcessedRow => row !== null)
      .sort(
        (a: ProcessedRow, b: ProcessedRow) =>
          new Date(a.date).getTime() - new Date(b.date).getTime()
      );

    console.log("Final processed rows:", rows.length);
    console.log("Sample processed data:", rows.slice(0, 2));

    return NextResponse.json(rows);
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    console.error("API Error:", err);

    return NextResponse.json(
      {
        error: "Failed to parse Excel",
        details: errorMessage,
      } as ApiResponse,
      { status: 500 }
    );
  }
}
