import { useState } from "react";
import { IndiaMap } from "./IndiaMap";
import { StateBarChart } from "./StateBarChart";
import { TrendChart } from "./TrendChart";
import { DataTable } from "./DataTable";
import { dengueData } from "@/data/dengueData";

interface DashboardPageProps {
  selectedYear: string;
  metric: "cases" | "deaths";
}

export const DashboardPage = ({ selectedYear, metric }: DashboardPageProps) => {
  const [selectedState, setSelectedState] = useState<string>("India");
  const [mapSelectedState, setMapSelectedState] = useState<string>();

  const handleStateClick = (stateName: string) => {
    setMapSelectedState(stateName);
    setSelectedState(stateName);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Map and Bar Chart Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <IndiaMap
          statesData={dengueData.states}
          selectedYear={selectedYear}
          metric={metric}
          onStateClick={handleStateClick}
          selectedState={mapSelectedState}
        />
        <StateBarChart
          selectedYear={selectedYear}
          metric={metric}
          onStateClick={handleStateClick}
        />
      </div>

      {/* Trend Chart */}
      <TrendChart
        selectedState={selectedState}
        onStateChange={setSelectedState}
      />

      {/* Data Table */}
      <DataTable metric={metric} />
    </div>
  );
};
