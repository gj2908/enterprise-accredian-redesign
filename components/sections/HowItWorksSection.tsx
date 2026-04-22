import { ClipboardList, Compass, Rocket, BarChart2, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Discovery & Needs Assessment",
    description:
      "Our consultants meet your L&D and HR leadership to understand skill gaps, team structure, business goals, and learning preferences.",
    duration: "Week 1",
  },
  {
    icon: Compass,
    number: "02",
    title: "Program Design & Pilot",
    description:
      "We co-design a structured program with curated content, milestones, and assessments. A pilot cohort validates fit before full rollout.",
    duration: "Weeks 2–3",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Deployment & Onboarding",
    description:
      "Learners are onboarded, managers briefed, and your enterprise dashboard configured. SSO and HRMS integrations activated in 48 hours.",
    duration: "Week 4",
  },
  {
    icon: BarChart2,
    number: "04",
    title: "Track, Measure & Improve",
    description:
      "Analytics track completions, performance, and skill gains. Quarterly business reviews ensure continuous improvement and ROI visibility.",
    duration: "Ongoing",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label">
            <span className="w-1 h-4 bg-[#0057FF] rounded-full" />
            The Process
          </span>
          <h2 className="section-title">From kickoff to measurable impact in weeks</h2>
          <p className="section-subtitle">
            A structured engagement model designed around enterprise-grade delivery standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
          {/* Connector line desktop */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px z-0"
            style={{ background: "linear-gradient(90deg, #E4E9F2 0%, #0057FF 50%, #E4E9F2 100%)" }}
          />

          {steps.map((step, i) => (
            <div key={step.number} className="relative z-10 flex flex-col items-center text-center group">
              <div className="relative w-24 h-24 bg-white border-2 border-[#E4E9F2] rounded-2xl flex flex-col items-center justify-center mb-6 shadow-sm group-hover:border-[#0057FF]/30 group-hover:shadow-brand-md transition-all duration-300">
                <step.icon className="w-7 h-7 text-[#0057FF] mb-1" />
                <span className="text-[10px] font-mono text-[#8896AB] font-bold tracking-wide">{step.duration}</span>
                <span className="absolute -top-3 -right-3 w-7 h-7 bg-[#0057FF] rounded-full flex items-center justify-center text-white text-xs font-bold font-mono shadow-brand-sm">
                  {i + 1}
                </span>
              </div>
              <span className="text-xs font-mono text-[#CBD5E1] mb-2 font-bold">{step.number}</span>
              <h3 className="font-display font-semibold text-[#0A0F1E] text-base mb-3 leading-snug">{step.title}</h3>
              <p className="text-[#3D4A63] text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div className="mt-16 bg-[#EBF1FF] border border-[#ADCAFF]/50 rounded-2xl p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-[#0A0F1E] text-xl mb-1">Ready to get started?</h3>
            <p className="text-[#3D4A63] text-sm">Talk to an enterprise consultant today. No commitment required.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="#contact" className="btn-primary">
              Schedule a Discovery Call
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#programs" className="btn-secondary hidden sm:inline-flex">Browse Programs</a>
          </div>
        </div>
      </div>
    </section>
  );
}
