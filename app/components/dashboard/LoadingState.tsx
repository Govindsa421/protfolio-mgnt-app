import { JSX } from "react";

interface ErrorStateProps {
  error: string;
}

export function LoadingState(): JSX.Element {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-lg">Loading...</div>
    </div>
  );
}

export function ErrorState({ error }: ErrorStateProps): JSX.Element {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-red-600">Error: {error}</div>
    </div>
  );
}

export function NoDataState(): JSX.Element {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-gray-500">No data available</div>
    </div>
  );
}
