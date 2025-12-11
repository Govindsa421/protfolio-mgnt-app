"use client";

import { JSX, useMemo } from "react";
import { Card, Title, Text } from "@tremor/react";
import { useEquityData } from "@/app/hooks/useEquityData";
import { useDateFilter } from "@/app/hooks/useDateFilter";
import { calcDrawdown } from "@/app/utils/helpers";
import {
  DateFilter,
  DataTable,
  EquityChart,
  DrawdownChart,
  LoadingState,
  ErrorState,
  NoDataState,
} from "../dashboard";

export default function ServerExcelDashboard(): JSX.Element {
  const { rows, loading, error } = useEquityData();
  const {
    startDate,
    endDate,
    filteredRows,
    setStartDate,
    setEndDate,
    resetFilters,
  } = useDateFilter(rows);

  const drawdown = useMemo(
    () => (filteredRows.length ? calcDrawdown(filteredRows) : []),
    [filteredRows]
  );

  // Loading state
  if (loading) return <LoadingState />;

  // Error state
  if (error) return <ErrorState error={error} />;

  // No data state
  if (!rows.length) return <NoDataState />;

  return (
    <div className="space-y-6">
      {/* Header Card with Table */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <Title>Trailing Returns</Title>
            <Text className="text-sm text-gray-500">
              Note: returns above 1 year are annualised.
            </Text>
          </div>

          <DateFilter
            startDate={startDate}
            endDate={endDate}
            minDate={rows[0].date}
            maxDate={rows[rows.length - 1].date}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            onReset={resetFilters}
          />
        </div>

        <DataTable data={filteredRows} />
      </Card>

      {/* Charts Card */}
      <Card>
        <Title>Equity Curve</Title>
        <div style={{ width: "100%", height: 360, marginTop: 12 }}>
          {/* Main Equity Chart */}
          <EquityChart data={filteredRows} />

          {/* Drawdown Chart */}
          <div style={{ width: "100%", height: 120, marginTop: 12 }}>
            <DrawdownChart data={drawdown} />
          </div>
        </div>
      </Card>

      {/* Optional: Statistics Card */}
      <Card>
        <Title>Portfolio Statistics</Title>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="text-center">
            <Text className="text-sm text-gray-500">Total Records</Text>
            <Text className="text-lg font-semibold">{filteredRows.length}</Text>
          </div>

          <div className="text-center">
            <Text className="text-sm text-gray-500">Date Range</Text>
            <Text className="text-lg font-semibold">
              {filteredRows.length > 0
                ? `${Math.ceil(
                    (new Date(
                      filteredRows[filteredRows.length - 1].date
                    ).getTime() -
                      new Date(filteredRows[0].date).getTime()) /
                      (1000 * 60 * 60 * 24)
                  )} days`
                : "0 days"}
            </Text>
          </div>

          <div className="text-center">
            <Text className="text-sm text-gray-500">Latest Focused</Text>
            <Text className="text-lg font-semibold">
              {filteredRows.length > 0
                ? filteredRows[filteredRows.length - 1].focused.toFixed(2)
                : "0.00"}
            </Text>
          </div>

          <div className="text-center">
            <Text className="text-sm text-gray-500">Latest Benchmark</Text>
            <Text className="text-lg font-semibold">
              {filteredRows.length > 0
                ? filteredRows[filteredRows.length - 1].benchmark.toFixed(2)
                : "0.00"}
            </Text>
          </div>
        </div>
      </Card>
    </div>
  );
}
