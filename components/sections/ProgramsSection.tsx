"use client";

import { useEffect, useState } from "react";
import { type Program } from "@/lib/api";
import { Clock, Users, Star, ArrowRight, Filter } from "lucide-react";

const categoryColors: Record<string, string> = {
  Technology: "bg-blue-50 text-blue-700 border-blue-100",
  Business: "bg-amber-50 text-amber-700 border-amber-100",
  Marketing: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Design: "bg-purple-50 text-purple-700 border-purple-100",
};

const levelColors: Record<string, string> = {
  Beginner: "bg-[#E6FBF7] text-[#00A884]",
  Intermediate: "bg-[#EBF1FF] text-[#0057FF]",
  Advanced: "bg-orange-50 text-orange-600",
};

const allCategories = ["All", "Technology", "Business", "Marketing", "Design"];

function ProgramCard({ program }: { program: Program }) {
  return (
    <div className="card group cursor-pointer">
      <div className="flex items-center justify-between mb-4">
        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border ${categoryColors[program.category] || "bg-[#F6F8FC] text-[#3D4A63] border-[#E4E9F2]"}`}>
          {program.category}
        </span>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${levelColors[program.level] || "bg-[#F6F8FC] text-[#3D4A63]"}`}>
          {program.level}
        </span>
      </div>
      <h3 className="font-display font-semibold text-[#0A0F1E] text-base leading-snug mb-4 group-hover:text-[#0057FF] transition-colors">
        {program.title}
      </h3>
      <div className="flex items-center gap-4 text-xs text-[#8896AB] border-t border-[#E4E9F2] pt-4">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {program.duration}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          {program.participants.toLocaleString()}
        </span>
        <span className="flex items-center gap-1.5 ml-auto">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span className="font-semibold text-[#0A0F1E]">{program.rating}</span>
        </span>
      </div>
    </div>
  );
}

export default function ProgramsSection() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    async function loadPrograms() {
      try {
        const response = await fetch("/api/programs");
        if (!response.ok) throw new Error("Failed to fetch programs");
        const result = await response.json();
        setPrograms(result.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error loading programs");
      } finally {
        setLoading(false);
      }
    }
    loadPrograms();
  }, []);

  const filtered = activeCategory === "All" ? programs : programs.filter((p) => p.category === activeCategory);

  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="section-label">
              <span className="w-1 h-4 bg-[#0057FF] rounded-full" />
              Program Catalog
            </span>
            <h2 className="section-title">Programs built for<br />workforce impact</h2>
          </div>
          <a href="#contact" className="btn-secondary self-start md:self-auto text-sm">
            Request Custom Program
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex items-center gap-2 mb-8 flex-wrap">
          <Filter className="w-4 h-4 text-[#8896AB]" />
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm font-semibold px-4 py-2 rounded-full border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#0057FF] text-white border-[#0057FF] shadow-brand-sm"
                  : "bg-white text-[#3D4A63] border-[#E4E9F2] hover:border-[#0057FF]/30 hover:bg-[#F6F8FC]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {error ? (
          <div className="text-center py-12">
            <p className="text-red-600 font-semibold">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-[#0057FF] text-white rounded-lg hover:bg-[#0047cc] transition"
            >
              Retry
            </button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 bg-[#F6F8FC] rounded-full mb-4 w-1/3" />
                <div className="h-5 bg-[#F6F8FC] rounded-full mb-2" />
                <div className="h-4 bg-[#F6F8FC] rounded-full w-2/3 mb-4" />
                <div className="h-px bg-[#E4E9F2] mb-4" />
                <div className="flex gap-4">
                  <div className="h-3 bg-[#F6F8FC] rounded-full w-16" />
                  <div className="h-3 bg-[#F6F8FC] rounded-full w-16" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((program) => <ProgramCard key={program.id} program={program} />)}
          </div>
        )}

        <div className="text-center mt-10">
          <a href="#contact" className="btn-secondary text-sm">
            View All 300+ Programs
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
