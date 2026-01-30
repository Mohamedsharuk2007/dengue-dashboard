import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getTrendData, formatNumber, dengueData } from "@/data/dengueData";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TrendChartProps {
  selectedState?: string;
  onStateChange: (state: string) => void;
}

export const TrendChart = ({ selectedState, onStateChange }: TrendChartProps) => {
  const data = getTrendData(selectedState === "India" ? undefined : selectedState);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const isProvisional = label === "2025";
      return (
        <div className="bg-popover border border-border rounded-lg shadow-lg p-3">
          <p className="font-semibold text-sm text-foreground mb-2">
            {label} {isProvisional && <span className="text-xs text-risk-medium">(Provisional)</span>}
          </p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: <span className="font-medium">{formatNumber(entry.value)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-xl border border-border p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          Year-over-Year Trend Analysis
        </h3>
        
        <Select value={selectedState || "India"} onValueChange={onStateChange}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="India">All India</SelectItem>
            {dengueData.states
              .filter(s => s.cases["2023"] !== null)
              .sort((a, b) => a.state.localeCompare(b.state))
              .map((state) => (
                <SelectItem key={state.state} value={state.state}>
                  {state.state}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--chart-grid))"
            />
            <XAxis
              dataKey="year"
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
            />
            <YAxis
              tickFormatter={(value) => {
                if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                return value.toString();
              }}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => (
                <span className="text-sm text-foreground">{value}</span>
              )}
            />
            <Line
              type="monotone"
              dataKey="cases"
              name="Cases"
              stroke="hsl(var(--chart-cases))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--chart-cases))", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="deaths"
              name="Deaths"
              stroke="hsl(var(--chart-deaths))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--chart-deaths))", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-muted-foreground mt-3 text-center">
        * 2025 data is provisional and subject to revision
      </p>
    </div>
  );
};
