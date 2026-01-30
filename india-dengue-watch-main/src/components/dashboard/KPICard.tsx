import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "cases" | "deaths" | "high" | "low";
  className?: string;
}

export const KPICard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = "default",
  className,
}: KPICardProps) => {
  const variantStyles = {
    default: "from-primary/10 to-primary/5 border-primary/20",
    cases: "from-risk-critical/10 to-risk-high/5 border-risk-critical/20",
    deaths: "from-chart-deaths/10 to-chart-deaths/5 border-chart-deaths/20",
    high: "from-risk-high/10 to-risk-medium/5 border-risk-high/20",
    low: "from-risk-low/10 to-risk-minimal/5 border-risk-low/20",
  };

  const iconStyles = {
    default: "bg-primary/20 text-primary",
    cases: "bg-risk-critical/20 text-risk-critical",
    deaths: "bg-chart-deaths/20 text-chart-deaths",
    high: "bg-risk-high/20 text-risk-high",
    low: "bg-risk-low/20 text-risk-low",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-gradient-to-br p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5",
        variantStyles[variant],
        className
      )}
    >
      {/* Background decoration */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-current/5 to-transparent" />
      
      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            {title}
          </p>
          <p className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={cn(
                  "text-xs font-medium",
                  trend.isPositive ? "text-risk-low" : "text-risk-critical"
                )}
              >
                {trend.isPositive ? "↓" : "↑"} {Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-muted-foreground">vs last year</span>
            </div>
          )}
        </div>
        
        <div className={cn("p-3 rounded-xl", iconStyles[variant])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};
