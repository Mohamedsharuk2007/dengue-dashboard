import { Bug, Heart, TrendingDown, TrendingUp, MapPin, AlertTriangle } from "lucide-react";
import { KPICard } from "./KPICard";
import { dengueData, formatNumber, getTopStates, getBottomStates } from "@/data/dengueData";

interface HomePageProps {
  selectedYear: string;
  metric: "cases" | "deaths";
}

export const HomePage = ({ selectedYear, metric }: HomePageProps) => {
  const totalCases = dengueData.indiaTotal.cases[selectedYear];
  const totalDeaths = dengueData.indiaTotal.deaths[selectedYear];
  
  const topStates = getTopStates(selectedYear, metric, 1);
  const bottomStates = getBottomStates(selectedYear, metric, 1);
  
  const highestState = topStates[0];
  const lowestState = bottomStates[0];

  // Calculate year-over-year change
  const prevYear = (parseInt(selectedYear) - 1).toString();
  const prevCases = dengueData.indiaTotal.cases[prevYear];
  const casesTrend = prevCases
    ? ((totalCases - prevCases) / prevCases) * 100
    : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-accent p-8 lg:p-12 text-primary-foreground">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-sm font-medium">Disease Surveillance Dashboard</span>
          </div>
          
          <h1 className="text-3xl lg:text-5xl font-bold mb-4 leading-tight">
            India Dengue Surveillance
            <br />
            <span className="text-primary-foreground/80">2021–2025</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-primary-foreground/90 max-w-2xl leading-relaxed">
            Comprehensive analysis of Dengue fever cases and deaths across all 
            states and union territories of India. Data sourced from the National 
            Vector Borne Disease Control Programme (NVBDCP).
          </p>
          
          {selectedYear === "2025" && (
            <div className="mt-6 inline-flex items-center gap-2 bg-risk-medium/20 border border-risk-medium/30 rounded-lg px-4 py-2">
              <span className="text-sm">
                ⚠️ 2025 data is <strong>provisional</strong> and subject to revision
              </span>
            </div>
          )}
        </div>

        {/* Decorative elements */}
        <div className="absolute right-8 top-8 lg:right-16 lg:top-1/2 lg:-translate-y-1/2 opacity-20">
          <Bug className="h-32 w-32 lg:h-48 lg:w-48" />
        </div>
      </section>

      {/* KPI Cards */}
      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Key Metrics for {selectedYear}
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Cases"
            value={formatNumber(totalCases)}
            subtitle="Reported across India"
            icon={Bug}
            variant="cases"
            trend={{
              value: Math.abs(Math.round(casesTrend)),
              isPositive: casesTrend < 0,
            }}
          />
          
          <KPICard
            title="Total Deaths"
            value={formatNumber(totalDeaths)}
            subtitle={`Case Fatality Rate: ${((totalDeaths / totalCases) * 100).toFixed(2)}%`}
            icon={Heart}
            variant="deaths"
          />
          
          <KPICard
            title="Highest Affected"
            value={highestState?.state || "N/A"}
            subtitle={`${formatNumber(highestState?.value || 0)} ${metric}`}
            icon={TrendingUp}
            variant="high"
          />
          
          <KPICard
            title="Lowest Reported"
            value={lowestState?.state || "N/A"}
            subtitle={`${formatNumber(lowestState?.value || 0)} ${metric}`}
            icon={TrendingDown}
            variant="low"
          />
        </div>
      </section>

      {/* Quick Facts */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Bug className="h-5 w-5 text-primary" />
            About Dengue Fever
          </h3>
          <div className="space-y-3 text-muted-foreground">
            <p>
              Dengue is a mosquito-borne viral infection causing flu-like illness 
              that can develop into severe dengue, potentially fatal if untreated.
            </p>
            <p>
              It is transmitted primarily by <em>Aedes aegypti</em> mosquitoes, which 
              breed in stagnant water during monsoon and post-monsoon seasons.
            </p>
            <div className="pt-2 border-t border-border">
              <p className="text-sm">
                <strong className="text-foreground">Prevention:</strong> Eliminate standing water, 
                use mosquito repellents, and wear protective clothing.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Regional Distribution
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">States/UTs Covered</span>
              <span className="font-semibold text-foreground">36</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Highest Burden Region</span>
              <span className="font-semibold text-foreground">South India</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Peak Season</span>
              <span className="font-semibold text-foreground">Jul–Nov</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Data Reporting Status</span>
              <span className="font-semibold text-risk-low">Active</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
