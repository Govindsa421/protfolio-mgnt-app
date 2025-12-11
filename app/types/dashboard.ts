export type EquityRow = {
  date: string;
  focused: number;
  benchmark: number;
};

export type DrawdownRow = {
  date: string;
  drawdown: number;
};

export type ApiResponse = {
  error?: string;
  details?: string;
};

export type DateFilterProps = {
  startDate: string;
  endDate: string;
  minDate: string;
  maxDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onReset: () => void;
};

export type DataTableProps = {
  data: EquityRow[];
};

export type ChartProps = {
  data: EquityRow[];
};

export type DrawdownChartProps = {
  data: DrawdownRow[];
};
