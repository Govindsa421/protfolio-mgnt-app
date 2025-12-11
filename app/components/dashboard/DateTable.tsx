import {
  Table,
  TableHead,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  Card,
} from "@tremor/react";
import { DataTableProps } from "@/app/types/dashboard";
import { JSX } from "react";

export function DataTable({ data }: DataTableProps): JSX.Element {
  return (
    <Card className="mt-6 p-4 shadow-sm">
      <div className="overflow-x-auto">
        <Table className="border border-gray-300">
          <TableHead>
            <TableRow className="border-b border-gray-300">
              <TableHeaderCell className="text-center border-r border-gray-300 bg-gray-100 p-4">
                Date
              </TableHeaderCell>
              <TableHeaderCell className="text-center border-r border-gray-300 bg-gray-100 p-4">
                Focused
              </TableHeaderCell>
              <TableHeaderCell className="text-center border-r border-gray-300 bg-gray-100 p-4">
                Benchmark
              </TableHeaderCell>
            </TableRow>
          </TableHead>
          <div className="max-h-64 overflow-y-auto block"></div>
          <TableBody>
            {data.length === 0 ? (
              <TableRow className="border-t border-gray-300">
                <TableCell colSpan={3} className="text-center text-gray-500">
                  No records in selected range
                </TableCell>
              </TableRow>
            ) : (
              data
                .slice(-8)
                .reverse()
                .map((r) => (
                  <TableRow key={r.date} className="border-t border-gray-300">
                    <TableCell className="text-center border-r border-gray-300">
                      {r.date}
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      {r.focused.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      {r.benchmark.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
