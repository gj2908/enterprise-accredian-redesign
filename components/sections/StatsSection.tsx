"use client";

import { useEffect, useState, useRef } from "react";
import type { Stat } from "@/lib/api";

function CountUp({ target, suffix }: { target: string; suffix?: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numericStr = target.replace(/[^0-9.]/g, "");
          const numeric = parseFloat(numericStr);
          const duration = 1800;
          const step = duration / 60;
          const increment = numeric / (duration / step);
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numeric) { current = numeric; clearInterval(timer); }
            setDisplay(Math.floor(current).toLocaleString());
          }, step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function StatsSection() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await fetch("/api/stats");
        if (!response.ok) throw new Error("Failed to fetch stats");
        const result = await response.json();
        setStats(result.data || []);
      } catch (error) {
        console.error("Error loading stats:", error);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <section id="why" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label">
            <span className="w-1 h-4 bg-[#0057FF] rounded-full" />
            By The Numbers
          </span>
          <h2 className="section-title">Results that speak for themselves</h2>
          <p className="section-subtitle">Every engagement is measured. Every program is designed for impact.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative bg-white rounded-2xl border border-[#E4E9F2] p-8 text-center hover:border-[#0057FF]/30 hover:shadow-brand-md transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#0057FF] to-[#00D4AA] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-[#EBF1FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="font-display font-bold text-4xl lg:text-5xl text-[#0A0F1E] mb-2 relative">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[#3D4A63] text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
