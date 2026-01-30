import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { getTopStates, formatNumber } from "@/data/dengueData";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { useState } from "react";

interface StateBarChartProps {
  selectedYear: string;
  metric: "cases" | "deaths";
  onStateClick?: (stateName: string) => void;
}

export const StateBarChart = ({
  selectedYear,
  metric,
  onStateClick,
}: StateBarChartProps) => {
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  
  const data = getTopStates(selectedYear, metric, 10);
  const sortedData = sortOrder === "asc" ? [...data].reverse() : data;

  const getBarColor = (index: number): string => {
    if (metric === "cases") {
      const colors = [
        "hsl(0, 80%, 45%)",
        "hsl(5, 75%, 48%)",
        "hsl(10, 70%, 50%)",
        "hsl(15, 65%, 52%)",
        "hsl(20, 60%, 55%)",
        "hsl(25, 55%, 58%)",
        "hsl(30, 50%, 60%)",
        "hsl(35, 45%, 62%)",
        "hsl(40, 40%, 65%)",
        "hsl(45, 35%, 68%)",
      ];
      return colors[index] || colors[9];
    } else {
      const colors = [
        "hsl(280, 60%, 45%)",
        "hsl(275, 55%, 48%)",
        "hsl(270, 50%, 50%)",
        "hsl(265, 45%, 52%)",
        "hsl(260, 40%, 55%)",
        "hsl(255, 35%, 58%)",
        "hsl(250, 30%, 60%)",
        "hsl(245, 25%, 62%)",
        "hsl(240, 20%, 65%)",
        "hsl(235, 15%, 68%)",
      ];
      return colors[index] || colors[9];
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-border rounded-lg shadow-lg p-3">
          <p className="font-semibold text-sm text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {metric === "cases" ? "Cases" : "Deaths"}:{" "}
            <span className="font-medium text-foreground">
              {formatNumber(payload[0].value)}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-xl border border-border p-4 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          Top 10 States by {metric === "cases" ? "Cases" : "Deaths"}
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}
          className="gap-2"
        >
          <ArrowUpDown className="h-4 w-4" />
          {sortOrder === "desc" ? "Highest First" : "Lowest First"}
        </Button>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sortedData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={true}
              vertical={false}
              stroke="hsl(var(--chart-grid))"
            />
            <XAxis
              type="number"
              tickFormatter={(value) => formatNumber(value)}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
            />
            <YAxis
              type="category"
              dataKey="state"
              tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
              width={95}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              radius={[0, 4, 4, 0]}
              cursor="pointer"
              onClick={(data) => onStateClick?.(data.state)}
            >
              {sortedData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={getBarColor(sortOrder === "desc" ? index : 9 - index)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
