import { 
  FileText, 
  AlertTriangle, 
  Shield, 
  Database,
  ExternalLink,
  Info
} from "lucide-react";
import { dengueData } from "@/data/dengueData";

export const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <section className="text-center">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
          About This Dashboard
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Understanding Dengue surveillance data for evidence-based 
          public health decision making
        </p>
      </section>

      {/* What is Dengue */}
      <section className="bg-card rounded-xl border border-border p-6 lg:p-8">
        <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <Info className="h-5 w-5 text-primary" />
          What is Dengue?
        </h2>
        <div className="prose prose-sm text-muted-foreground space-y-4">
          <p>
            Dengue fever is a mosquito-borne tropical disease caused by the dengue virus. 
            It is spread by several species of <em>Aedes</em> mosquitoes, principally 
            <em>Aedes aegypti</em>. The virus has five serotypes, and infection with one 
            provides lifelong immunity to that type but only short-term immunity to the others.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Symptoms</h4>
              <ul className="text-sm space-y-1">
                <li>• High fever (40°C/104°F)</li>
                <li>• Severe headache</li>
                <li>• Pain behind the eyes</li>
                <li>• Muscle and joint pains</li>
                <li>• Nausea and vomiting</li>
                <li>• Skin rash</li>
              </ul>
            </div>
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Prevention</h4>
              <ul className="text-sm space-y-1">
                <li>• Eliminate mosquito breeding sites</li>
                <li>• Use mosquito repellents</li>
                <li>• Wear long-sleeved clothing</li>
                <li>• Use window screens</li>
                <li>• Sleep under mosquito nets</li>
                <li>• Community awareness programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Data Matters */}
      <section className="bg-card rounded-xl border border-border p-6 lg:p-8">
        <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Why Data-Driven Surveillance Matters
        </h2>
        <div className="space-y-4 text-muted-foreground">
          <p>
            Effective disease surveillance is the cornerstone of public health response. 
            By systematically collecting, analyzing, and interpreting health data, we can:
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-2">Early</div>
              <p className="text-sm">Detection of outbreaks before they spread</p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-3xl font-bold text-accent mb-2">Targeted</div>
              <p className="text-sm">Resource allocation to high-risk areas</p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-3xl font-bold text-risk-low mb-2">Informed</div>
              <p className="text-sm">Policy decisions based on evidence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Source */}
      <section className="bg-card rounded-xl border border-border p-6 lg:p-8">
        <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <Database className="h-5 w-5 text-primary" />
          Data Source & Methodology
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
            <FileText className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground">Primary Source</h4>
              <p className="text-sm text-muted-foreground mt-1">
                National Vector Borne Disease Control Programme (NVBDCP), 
                Ministry of Health and Family Welfare, Government of India
              </p>
              <a 
                href="https://nvbdcp.gov.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-2"
              >
                Visit NVBDCP Website
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            <p><strong className="text-foreground">Data Collection:</strong> State and district health departments report cases and deaths to the central surveillance system.</p>
            <p><strong className="text-foreground">Reporting Period:</strong> {dengueData.metadata.years[0]}–{dengueData.metadata.years[dengueData.metadata.years.length - 1]}</p>
            <p><strong className="text-foreground">Last Updated:</strong> {dengueData.metadata.lastUpdated}</p>
            <p><strong className="text-foreground">Coverage:</strong> All 36 States and Union Territories of India</p>
          </div>
        </div>
      </section>

      {/* Disclaimers */}
      <section className="bg-risk-medium/10 border border-risk-medium/30 rounded-xl p-6 lg:p-8">
        <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-risk-medium" />
          Important Disclaimers
        </h2>
        <ul className="space-y-3 text-muted-foreground">
          {dengueData.metadata.notes.map((note, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-risk-medium">•</span>
              <span>{note}</span>
            </li>
          ))}
          <li className="flex items-start gap-2">
            <span className="text-risk-medium">•</span>
            <span>
              <strong>"NR"</strong> indicates data Not Reported by the state/UT health department
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-risk-medium">•</span>
            <span>
              Some regions (e.g., Ladakh) are non-endemic and may not report dengue cases
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-risk-medium">•</span>
            <span>
              This dashboard is for informational purposes only and should not be used for clinical decisions
            </span>
          </li>
        </ul>
      </section>

      {/* Footer Note */}
      <section className="text-center text-sm text-muted-foreground pb-8">
        <p>
          Dashboard built with React, Recharts, and Tailwind CSS. 
          For educational and public awareness purposes.
        </p>
      </section>
    </div>
  );
};
