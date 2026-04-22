import { BarChart3, BookOpen, Users, Settings, ShieldCheck, Zap, Globe, Cpu, ArrowRight } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Curated Program Library", description: "300+ industry-aligned programs across Data, Product, Marketing, Cloud, and Leadership — co-designed with IIT and IIM faculty." },
  { icon: Users, title: "Cohort-Based Learning", description: "Live sessions, peer learning pods, and structured assignments drive 3x better outcomes versus self-paced formats." },
  { icon: BarChart3, title: "Enterprise Analytics", description: "Real-time dashboards give L&D and HR teams visibility into enrollment, progress, assessments, and business impact." },
  { icon: Settings, title: "Custom Learning Paths", description: "Align programs to role requirements, department goals, and organizational competency frameworks." },
  { icon: ShieldCheck, title: "Security & Compliance", description: "SOC 2 Type II, ISO 27001, and GDPR-compliant infrastructure. SSO, RBAC, and audit-ready reporting included." },
  { icon: Zap, title: "HRMS Integration", description: "Seamless sync with Workday, SAP SuccessFactors, Darwinbox, and other HR systems via REST APIs." },
  { icon: Globe, title: "Multilingual Support", description: "Deliver programs in Hindi, Tamil, Telugu, and 10+ regional languages to reach your full workforce." },
  { icon: Cpu, title: "AI-Powered Insights", description: "Skill gap analysis, personalized recommendations, and predictive completion scores for every learner." },
];

const integrations = ["Workday", "SAP SuccessFactors", "Darwinbox", "BambooHR", "Microsoft Teams", "Slack", "Okta", "Google Workspace"];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-[#F6F8FC] border-y border-[#E4E9F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="section-label">
              <span className="w-1 h-4 bg-[#0057FF] rounded-full" />
              Platform Capabilities
            </span>
            <h2 className="section-title">
              Everything your L&amp;D team needs,
              <br />in one platform
            </h2>
            <p className="section-subtitle">
              Built for scale — from 50-person pilots to organization-wide rollouts across multiple geographies.
            </p>
          </div>
          <a href="#contact" className="btn-primary shrink-0 self-start">
            See Full Platform Tour
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-white rounded-2xl border border-[#E4E9F2] p-6 hover:border-[#0057FF]/20 hover:shadow-brand-sm transition-all duration-300 cursor-default"
            >
              <div className="w-11 h-11 bg-[#EBF1FF] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#D6E4FF] transition-colors duration-200">
                <feature.icon className="w-5 h-5 text-[#0057FF]" />
              </div>
              <h3 className="font-display font-semibold text-[#0A0F1E] text-sm leading-snug mb-2">{feature.title}</h3>
              <p className="text-[#3D4A63] text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Integrations strip */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="shrink-0">
            <p className="text-[10px] font-bold text-[#8896AB] uppercase tracking-[0.15em] mb-1">Integrates with</p>
            <p className="text-[#8896AB] text-xs">your existing HR &amp; communication stack</p>
          </div>
          <div className="h-px sm:h-8 sm:w-px bg-[#E4E9F2] shrink-0" />
          <div className="flex flex-wrap gap-2">
            {integrations.map((name) => (
              <span key={name} className="text-xs font-semibold text-[#3D4A63] bg-[#F6F8FC] border border-[#E4E9F2] rounded-full px-3 py-1.5 hover:border-[#0057FF]/30 transition-colors">
                {name}
              </span>
            ))}
          </div>
          <a href="#contact" className="btn-secondary text-xs shrink-0 ml-auto hidden lg:inline-flex">
            View All Integrations
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
