import { useState } from "react";
import { StateData, formatNumber } from "@/data/dengueData";
import { cn } from "@/lib/utils";

interface IndiaMapProps {
  statesData: StateData[];
  selectedYear: string;
  metric: "cases" | "deaths";
  onStateClick?: (stateName: string) => void;
  selectedState?: string;
}

// Simplified India map paths for key states
const statesPaths: { [key: string]: { path: string; cx: number; cy: number } } = {
  "Maharashtra": { path: "M180,280 L220,260 L260,280 L280,320 L260,360 L220,380 L180,360 L160,320 Z", cx: 220, cy: 320 },
  "Karnataka": { path: "M180,380 L220,360 L260,380 L260,440 L220,460 L180,440 Z", cx: 220, cy: 410 },
  "Kerala": { path: "M200,460 L220,450 L230,500 L220,540 L200,530 L190,490 Z", cx: 210, cy: 495 },
  "Tamil Nadu": { path: "M230,440 L280,420 L300,460 L290,520 L250,540 L220,520 L230,480 Z", cx: 260, cy: 480 },
  "Andhra Pradesh": { path: "M260,340 L320,320 L340,360 L320,400 L280,420 L240,400 L260,360 Z", cx: 290, cy: 370 },
  "Telangana": { path: "M260,300 L320,280 L340,320 L320,340 L280,350 L260,330 Z", cx: 295, cy: 315 },
  "Odisha": { path: "M340,280 L400,260 L420,300 L400,340 L360,340 L340,310 Z", cx: 375, cy: 300 },
  "West Bengal": { path: "M400,220 L430,200 L450,240 L440,300 L410,320 L390,280 L400,240 Z", cx: 420, cy: 260 },
  "Bihar": { path: "M360,200 L400,180 L420,210 L400,240 L370,250 L350,230 Z", cx: 380, cy: 215 },
  "Jharkhand": { path: "M350,240 L400,230 L410,270 L390,300 L350,290 L340,260 Z", cx: 375, cy: 265 },
  "Uttar Pradesh": { path: "M260,160 L340,140 L380,180 L360,220 L300,240 L260,220 L240,180 Z", cx: 305, cy: 190 },
  "Madhya Pradesh": { path: "M220,220 L300,200 L340,240 L320,290 L260,310 L200,290 L200,250 Z", cx: 265, cy: 255 },
  "Rajasthan": { path: "M140,140 L220,120 L260,170 L240,240 L180,260 L120,220 L120,180 Z", cx: 185, cy: 190 },
  "Gujarat": { path: "M100,220 L160,200 L180,260 L160,320 L100,340 L60,300 L80,260 Z", cx: 125, cy: 270 },
  "Punjab": { path: "M180,80 L220,70 L240,100 L220,130 L180,130 L160,100 Z", cx: 200, cy: 100 },
  "Haryana": { path: "M200,120 L240,110 L260,150 L240,180 L200,180 L180,150 Z", cx: 220, cy: 145 },
  "Delhi": { path: "M230,150 L245,145 L250,160 L240,170 L225,165 Z", cx: 237, cy: 158 },
  "Uttarakhand": { path: "M260,90 L300,80 L320,110 L300,140 L260,140 L250,110 Z", cx: 280, cy: 110 },
  "Himachal Pradesh": { path: "M230,60 L280,50 L300,80 L280,100 L240,100 L220,80 Z", cx: 260, cy: 75 },
  "Jammu & Kashmir": { path: "M200,20 L280,10 L300,50 L280,80 L220,80 L180,50 Z", cx: 240, cy: 50 },
  "Assam": { path: "M460,200 L520,190 L540,220 L520,250 L470,250 L450,230 Z", cx: 490, cy: 220 },
  "Chhattisgarh": { path: "M320,280 L370,260 L400,300 L380,350 L340,360 L310,320 Z", cx: 355, cy: 310 },
  "Goa": { path: "M175,400 L195,395 L200,420 L185,435 L170,420 Z", cx: 185, cy: 415 },
};

const getRiskColor = (value: number | null, metric: "cases" | "deaths", maxValue: number): string => {
  if (value === null) return "fill-risk-none";
  
  const ratio = value / maxValue;
  
  if (metric === "cases") {
    if (ratio > 0.7) return "fill-risk-critical";
    if (ratio > 0.4) return "fill-risk-high";
    if (ratio > 0.2) return "fill-risk-medium";
    if (ratio > 0.05) return "fill-risk-low";
    return "fill-risk-minimal";
  } else {
    if (ratio > 0.6) return "fill-risk-critical";
    if (ratio > 0.3) return "fill-risk-high";
    if (ratio > 0.15) return "fill-risk-medium";
    if (ratio > 0.05) return "fill-risk-low";
    return "fill-risk-minimal";
  }
};

export const IndiaMap = ({
  statesData,
  selectedYear,
  metric,
  onStateClick,
  selectedState,
}: IndiaMapProps) => {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const maxValue = Math.max(
    ...statesData.map((s) => s[metric][selectedYear] || 0)
  );

  const getStateData = (stateName: string) => {
    return statesData.find((s) => s.state === stateName);
  };

  const handleMouseMove = (e: React.MouseEvent, stateName: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setHoveredState(stateName);
  };

  return (
    <div className="relative bg-card rounded-xl border border-border p-4 lg:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        State-wise {metric === "cases" ? "Cases" : "Deaths"} Distribution
      </h3>
      
      <div className="relative overflow-hidden">
        <svg
          viewBox="0 0 600 600"
          className="w-full h-auto max-h-[500px]"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Background */}
          <rect x="0" y="0" width="600" height="600" className="fill-muted/30" rx="8" />
          
          {/* Map outline */}
          <path
            d="M120,20 Q80,100 60,180 Q40,280 60,380 Q80,480 180,540 Q280,580 380,540 Q480,500 520,400 Q560,300 540,200 Q520,100 460,60 Q380,20 280,10 Q180,0 120,20 Z"
            className="fill-secondary/50 stroke-border"
            strokeWidth="2"
          />

          {/* State regions */}
          {Object.entries(statesPaths).map(([stateName, { path, cx, cy }]) => {
            const stateData = getStateData(stateName);
            const value = stateData?.[metric][selectedYear];
            const colorClass = getRiskColor(value ?? null, metric, maxValue);
            const isSelected = selectedState === stateName;
            const isHovered = hoveredState === stateName;

            return (
              <g key={stateName}>
                <path
                  d={path}
                  className={cn(
                    colorClass,
                    "stroke-map-border cursor-pointer transition-all duration-200",
                    isSelected && "stroke-primary stroke-[3]",
                    isHovered && "opacity-80 stroke-map-hover stroke-2"
                  )}
                  strokeWidth={isSelected ? 3 : 1}
                  onClick={() => onStateClick?.(stateName)}
                  onMouseMove={(e) => handleMouseMove(e, stateName)}
                  onMouseLeave={() => setHoveredState(null)}
                />
                <text
                  x={cx}
                  y={cy}
                  className="fill-foreground text-[8px] font-medium pointer-events-none"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {stateName.slice(0, 3)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoveredState && (
          <div
            className="absolute z-10 bg-popover border border-border rounded-lg shadow-lg p-3 pointer-events-none animate-scale-in"
            style={{
              left: Math.min(tooltipPosition.x + 10, 250),
              top: tooltipPosition.y - 10,
            }}
          >
            <p className="font-semibold text-sm text-foreground">{hoveredState}</p>
            <div className="mt-1 space-y-0.5">
              <p className="text-xs text-muted-foreground">
                Cases: <span className="font-medium text-foreground">
                  {formatNumber(getStateData(hoveredState)?.cases[selectedYear] ?? null)}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">
                Deaths: <span className="font-medium text-foreground">
                  {formatNumber(getStateData(hoveredState)?.deaths[selectedYear] ?? null)}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">Year: {selectedYear}</p>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-risk-critical" />
          <span className="text-xs text-muted-foreground">Critical</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-risk-high" />
          <span className="text-xs text-muted-foreground">High</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-risk-medium" />
          <span className="text-xs text-muted-foreground">Medium</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-risk-low" />
          <span className="text-xs text-muted-foreground">Low</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-risk-none" />
          <span className="text-xs text-muted-foreground">NR</span>
        </div>
      </div>
    </div>
  );
};
