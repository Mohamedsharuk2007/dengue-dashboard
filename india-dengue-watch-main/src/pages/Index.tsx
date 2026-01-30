import { useState, useEffect } from "react";
import { Navbar } from "@/components/dashboard/Navbar";
import { HomePage } from "@/components/dashboard/HomePage";
import { AboutPage } from "@/components/dashboard/AboutPage";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

const Index = () => {
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedMetric, setSelectedMetric] = useState<"cases" | "deaths">("cases");
  const [activeTab, setActiveTab] = useState("home");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomePage selectedYear={selectedYear} metric={selectedMetric} />;
      case "dashboard":
        return <DashboardPage selectedYear={selectedYear} metric={selectedMetric} />;
      case "about":
        return <AboutPage />;
      default:
        return <HomePage selectedYear={selectedYear} metric={selectedMetric} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        selectedMetric={selectedMetric}
        onMetricChange={setSelectedMetric}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        darkMode={darkMode}
        onDarkModeToggle={() => setDarkMode(!darkMode)}
      />
      
      <main className="container mx-auto px-4 py-6 lg:py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              India Dengue Surveillance Dashboard • Data visualization for public health analysis
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Source: NVBDCP, Govt. of India</span>
              <span>|</span>
              <span>Last Updated: Jan 2025</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
