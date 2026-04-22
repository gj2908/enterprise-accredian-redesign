import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";

const proof = [
  { value: "300+", label: "Enterprise Partners" },
  { value: "50K+", label: "Learners Trained" },
  { value: "87%",  label: "Completion Rate" },
  { value: "4.8",  label: "Average Rating" },
];

const bullets = [
  "30-day pilot at no risk",
  "Dedicated success manager",
  "Full analytics from day one",
];

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #003CB3 0%, #0057FF 50%, #3379FF 100%)" }}>
      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Teal accent blob */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#00D4AA] opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white opacity-5 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl mb-6 border border-white/20">
          <Building2 className="w-7 h-7 text-white" />
        </div>
        <h2 className="font-display font-bold text-3xl lg:text-5xl text-white mb-5 leading-tight">
          Your workforce transformation
          <br />
          starts with one conversation
        </h2>
        <p className="text-[#ADCAFF] text-lg mb-8 max-w-xl mx-auto">
          Join 300+ enterprises that have chosen Accredian to build skill-first organizations — with real outcomes, not just certificates.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mb-10">
          {bullets.map((b) => (
            <span key={b} className="flex items-center gap-2 text-[#D6E4FF] text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#00D4AA]" />
              {b}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-[#0057FF] font-semibold px-8 py-4 rounded-xl hover:bg-[#EBF1FF] transition-all duration-200 shadow-lg text-sm hover:-translate-y-0.5"
          >
            Schedule a Free Demo
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#programs"
            className="inline-flex items-center gap-2 text-[#ADCAFF] hover:text-white font-semibold text-sm transition-colors"
          >
            Browse Programs
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Social proof */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/20 pt-12">
          {proof.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display font-bold text-3xl text-white mb-1">{s.value}</p>
              <p className="text-[#85AFFF] text-xs font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
