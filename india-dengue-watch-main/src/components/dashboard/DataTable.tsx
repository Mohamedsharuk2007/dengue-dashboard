import { useState, useMemo } from "react";
import { dengueData, formatNumber } from "@/data/dengueData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Download, ArrowUpDown, FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";

interface DataTableProps {
  metric: "cases" | "deaths";
}

type SortConfig = {
  key: string;
  direction: "asc" | "desc";
};

export const DataTable = ({ metric }: DataTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: "2023",
    direction: "desc",
  });

  const years = dengueData.metadata.years.map(String);

  const filteredData = useMemo(() => {
    let data = dengueData.states.filter((state) =>
      state.state.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort data
    data = [...data].sort((a, b) => {
      if (sortConfig.key === "state") {
        return sortConfig.direction === "asc"
          ? a.state.localeCompare(b.state)
          : b.state.localeCompare(a.state);
      }

      const aValue = a[metric][sortConfig.key] ?? -1;
      const bValue = b[metric][sortConfig.key] ?? -1;

      return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
    });

    return data;
  }, [searchTerm, sortConfig, metric]);

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "desc" ? "asc" : "desc",
    }));
  };

  const getMaxValue = (year: string) => {
    return Math.max(
      ...dengueData.states.map((s) => s[metric][year] ?? 0)
    );
  };

  const exportToCSV = () => {
    const headers = ["State/UT", ...years.map((y) => `${metric} (${y})`)];
    const rows = filteredData.map((state) => [
      state.state,
      ...years.map((y) => state[metric][y]?.toString() ?? "NR"),
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dengue_${metric}_data.csv`;
    a.click();
  };

  const isMaxValue = (value: number | null, year: string) => {
    if (value === null) return false;
    return value === getMaxValue(year);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          Detailed {metric === "cases" ? "Cases" : "Deaths"} Data
        </h3>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-full sm:w-56"
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={exportToCSV} className="gap-2">
              <Download className="h-4 w-4" />
              CSV
            </Button>
            <Button variant="outline" size="sm" onClick={exportToCSV} className="gap-2">
              <FileSpreadsheet className="h-4 w-4" />
              Excel
            </Button>
          </div>
        </div>
      </div>

      <div className="relative overflow-x-auto rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-48">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("state")}
                  className="gap-1 -ml-2 font-semibold"
                >
                  State / UT
                  <ArrowUpDown className="h-3 w-3" />
                </Button>
              </TableHead>
              {years.map((year) => (
                <TableHead key={year} className="text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort(year)}
                    className="gap-1 font-semibold"
                  >
                    {year}
                    {year === "2025" && " *"}
                    <ArrowUpDown className="h-3 w-3" />
                  </Button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((state, idx) => (
              <TableRow
                key={state.state}
                className={cn(
                  "hover:bg-muted/30 transition-colors",
                  idx % 2 === 0 && "bg-muted/10"
                )}
              >
                <TableCell className="font-medium text-foreground">
                  {state.state}
                </TableCell>
                {years.map((year) => {
                  const value = state[metric][year];
                  const isMax = isMaxValue(value, year);
                  const isNR = value === null;

                  return (
                    <TableCell
                      key={year}
                      className={cn(
                        "text-center tabular-nums",
                        isMax && "font-bold text-risk-critical bg-risk-critical/10",
                        isNR && "text-muted-foreground italic"
                      )}
                    >
                      {formatNumber(value)}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-2">
        <p className="text-sm text-muted-foreground">
          Showing {filteredData.length} of {dengueData.states.length} states
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="font-bold text-risk-critical">Bold Red</span> = Highest value
          </span>
          <span className="italic">NR = Not Reported</span>
          <span>* = Provisional</span>
        </div>
      </div>
    </div>
  );
};
