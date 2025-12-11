import { DateFilterProps } from "@/app/types/dashboard";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { JSX } from "react";

export function DateFilter({
  startDate,
  endDate,
  minDate,
  maxDate,
  onStartDateChange,
  onEndDateChange,
  onReset,
}: DateFilterProps): JSX.Element {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col">
        <label className="text-xs text-gray-500" htmlFor="start-date">
          From date
        </label>
        <input
          id="start-date"
          type="date"
          value={startDate}
          max={endDate || maxDate}
          min={minDate}
          onChange={(e) => onStartDateChange(e.target.value)}
          className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col">
        <label className="text-xs text-gray-500" htmlFor="end-date">
          To date
        </label>
        <input
          id="end-date"
          type="date"
          value={endDate}
          min={startDate || minDate}
          max={maxDate}
          onChange={(e) => onEndDateChange(e.target.value)}
          className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex gap-2 cursor-pointer">
        <button
          onClick={onReset}
          className="text-sm text-indigo-600 underline ml-2 hover:text-indigo-800 transition-colors cursor-pointer"
          type="button"
        >
          <ArrowPathIcon className="h-5 w-5" />
        </button>
        <p>Reset</p>
      </div>
    </div>
  );
}
