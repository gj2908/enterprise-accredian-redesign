"use client";

import { ArrowRight, Shield, Award, TrendingUp, CheckCircle, Sparkles } from "lucide-react";

const trustBadges = [
  { icon: Shield, label: "SOC 2 Certified" },
  { icon: Award, label: "ISO 27001" },
  { icon: TrendingUp, label: "87% Completion Rate" },
];

const heroFeatures = [
  "No lock-in contracts",
  "30-day pilot included",
  "Dedicated success manager",
];

export default function HeroSection() {
  return (
    <section className="relative bg-white pt-28 pb-24 overflow-hidden">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none grid-dot-bg"
        style={{ opacity: 0.5 }}
      />
      {/* Blue radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top, rgba(0,87,255,0.07) 0%, transparent 65%)" }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Eyebrow badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#EBF1FF] border border-[#ADCAFF] rounded-full px-4 py-2">
            <span className="relative flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#00D4AA]" />
              <span className="absolute w-3 h-3 rounded-full bg-[#00D4AA] opacity-40 animate-ping" />
            </span>
            <span className="text-[#0057FF] text-xs font-bold tracking-wide">
              300+ enterprise partners across India &amp; Southeast Asia
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-[72px] font-bold text-[#0A0F1E] leading-[1.05] tracking-tight mb-6">
            Upskill Your
            <br />
            <span className="relative inline-block">
              <span className="text-[#0057FF]">Workforce at Scale</span>
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 400 8" preserveAspectRatio="none">
                <path d="M0 6 Q100 2 200 6 Q300 10 400 6" stroke="#00D4AA" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-[#3D4A63] leading-relaxed max-w-2xl mx-auto">
            Partner with Accredian to build structured, outcome-driven learning programs that close
            skill gaps and deliver measurable ROI — from 50 learners to 50,000.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex items-center justify-center gap-6 flex-wrap mb-10">
          {heroFeatures.map((f) => (
            <span key={f} className="flex items-center gap-1.5 text-[#3D4A63] text-sm">
              <CheckCircle className="w-4 h-4 text-[#00D4AA]" />
              {f}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#0057FF] text-white px-8 py-4 rounded-xl font-semibold text-sm hover:bg-[#003CB3] transition-all duration-200 shadow-brand-md hover:shadow-brand-lg hover:-translate-y-0.5"
          >
            Schedule a Free Demo
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#programs"
            className="inline-flex items-center gap-2 bg-white text-[#0A0F1E] border border-[#E4E9F2] px-8 py-4 rounded-xl font-semibold text-sm hover:bg-[#F6F8FC] hover:border-[#0057FF]/30 transition-all duration-200 hover:-translate-y-0.5"
          >
            Browse Programs
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-8 flex-wrap mb-20">
          {trustBadges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-[#8896AB] text-sm">
              <badge.icon className="w-4 h-4" />
              <span>{badge.label}</span>
            </div>
          ))}
        </div>

        {/* Dashboard preview */}
        <div className="relative max-w-5xl mx-auto">
          {/* Glow behind card */}
          <div className="absolute -inset-4 bg-gradient-to-b from-[#0057FF]/8 to-transparent rounded-3xl blur-xl pointer-events-none" />
          <div className="relative rounded-2xl border border-[#E4E9F2] shadow-2xl overflow-hidden bg-white">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#F6F8FC] border-b border-[#E4E9F2]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-300" />
                <div className="w-3 h-3 rounded-full bg-amber-300" />
                <div className="w-3 h-3 rounded-full bg-emerald-300" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white border border-[#E4E9F2] rounded-lg px-3 py-1.5 text-xs text-[#8896AB] flex items-center gap-2 max-w-xs mx-auto">
                  <Shield className="w-3 h-3 text-[#00D4AA] shrink-0" />
                  enterprise.accredian.com/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard body */}
            <div className="p-6 bg-[#F6F8FC]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[10px] text-[#8896AB] font-mono uppercase tracking-[0.15em] mb-0.5">Enterprise Dashboard</p>
                  <h3 className="text-lg font-bold text-[#0A0F1E] font-display">Q4 2024 Learning Overview</h3>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="text-xs bg-white border border-[#E4E9F2] rounded-lg px-3 py-2 text-[#3D4A63] hidden sm:block">Oct – Dec 2024</span>
                  <span className="text-xs bg-[#0057FF] text-white rounded-lg px-3 py-2 font-semibold">Export Report</span>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                {[
                  { label: "Active Learners", value: "1,248", delta: "+12%", up: true },
                  { label: "Courses Enrolled", value: "3,874", delta: "+8%", up: true },
                  { label: "Completions", value: "921", delta: "+23%", up: true },
                  { label: "Avg. Score", value: "84%", delta: "-2%", up: false },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl border border-[#E4E9F2] p-4">
                    <p className="text-xs text-[#8896AB] mb-1.5">{stat.label}</p>
                    <p className="text-2xl font-bold text-[#0A0F1E] font-display">{stat.value}</p>
                    <span className={`text-xs font-semibold ${stat.up ? "text-[#00D4AA]" : "text-red-500"}`}>
                      {stat.delta} vs last quarter
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl border border-[#E4E9F2] p-5">
                  <p className="text-[10px] font-bold text-[#8896AB] uppercase tracking-[0.12em] mb-4">Program Completion Rate</p>
                  {[
                    { name: "Data Science", pct: 78 },
                    { name: "Product Mgmt", pct: 91 },
                    { name: "Cloud & DevOps", pct: 65 },
                    { name: "Digital Marketing", pct: 84 },
                  ].map((p) => (
                    <div key={p.name} className="mb-3.5 last:mb-0">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-[#3D4A63] font-medium">{p.name}</span>
                        <span className="font-bold text-[#0A0F1E]">{p.pct}%</span>
                      </div>
                      <div className="h-1.5 bg-[#F6F8FC] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${p.pct}%`, background: "linear-gradient(90deg, #0057FF, #00D4AA)" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-xl border border-[#E4E9F2] p-5">
                  <p className="text-[10px] font-bold text-[#8896AB] uppercase tracking-[0.12em] mb-4">Top Performers This Quarter</p>
                  {[
                    { name: "Anjali Singh", dept: "Engineering", score: 96 },
                    { name: "Rahul Verma", dept: "Product", score: 93 },
                    { name: "Meera Iyer", dept: "Marketing", score: 91 },
                    { name: "Kiran Nair", dept: "Data", score: 89 },
                  ].map((u, i) => (
                    <div key={u.name} className="flex items-center gap-3 mb-3.5 last:mb-0">
                      <span className="text-xs text-[#8896AB] font-mono w-5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <div className="w-8 h-8 rounded-full bg-[#EBF1FF] flex items-center justify-center shrink-0">
                        <span className="text-xs font-bold text-[#0057FF]">{u.name.charAt(0)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#0A0F1E] truncate">{u.name}</p>
                        <p className="text-xs text-[#8896AB]">{u.dept}</p>
                      </div>
                      <span className="text-sm font-bold text-[#0A0F1E]">{u.score}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white border border-[#E4E9F2] rounded-full px-5 py-2.5 shadow-lg flex items-center gap-2.5 whitespace-nowrap z-10">
            <TrendingUp className="w-4 h-4 text-[#00D4AA]" />
            <span className="text-xs font-bold text-[#0A0F1E]">
              87% average program completion across all enterprise cohorts
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
