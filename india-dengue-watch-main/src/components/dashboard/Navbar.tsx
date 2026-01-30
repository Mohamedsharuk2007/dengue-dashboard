import { useState } from "react";
import { Activity, Menu, X, Moon, Sun, Info, Home, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { dengueData } from "@/data/dengueData";

interface NavbarProps {
  selectedYear: string;
  onYearChange: (year: string) => void;
  selectedMetric: "cases" | "deaths";
  onMetricChange: (metric: "cases" | "deaths") => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
}

export const Navbar = ({
  selectedYear,
  onYearChange,
  selectedMetric,
  onMetricChange,
  activeTab,
  onTabChange,
  darkMode,
  onDarkModeToggle,
}: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "about", label: "About", icon: Info },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg lg:text-xl font-bold text-foreground leading-tight">
                India Dengue Surveillance
              </h1>
              <p className="text-xs text-muted-foreground">
                2021–2025 Data Analysis
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onTabChange(item.id)}
                className="gap-2"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 lg:gap-4">
            {/* Year Selector */}
            <Select value={selectedYear} onValueChange={onYearChange}>
              <SelectTrigger className="w-24 lg:w-28 h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {dengueData.metadata.years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                    {year === 2025 && " *"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Metric Toggle */}
            <div className="hidden sm:flex bg-muted rounded-lg p-1">
              <Button
                variant={selectedMetric === "cases" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onMetricChange("cases")}
                className="h-7 px-3 text-xs font-medium"
              >
                Cases
              </Button>
              <Button
                variant={selectedMetric === "deaths" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onMetricChange("deaths")}
                className="h-7 px-3 text-xs font-medium"
              >
                Deaths
              </Button>
            </div>

            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onDarkModeToggle}
              className="h-9 w-9"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-9 w-9"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "secondary" : "ghost"}
                  onClick={() => {
                    onTabChange(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className="justify-start gap-2"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              ))}
              
              {/* Mobile Metric Toggle */}
              <div className="flex gap-2 mt-2 pt-2 border-t border-border">
                <Button
                  variant={selectedMetric === "cases" ? "default" : "outline"}
                  size="sm"
                  onClick={() => onMetricChange("cases")}
                  className="flex-1"
                >
                  Cases
                </Button>
                <Button
                  variant={selectedMetric === "deaths" ? "default" : "outline"}
                  size="sm"
                  onClick={() => onMetricChange("deaths")}
                  className="flex-1"
                >
                  Deaths
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
