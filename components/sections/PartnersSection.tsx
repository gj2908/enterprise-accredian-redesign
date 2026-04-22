"use client";

import { useEffect, useState } from "react";
import { fetchPartners, type Partner } from "@/lib/api";

export default function PartnersSection() {
  const [partners, setPartners] = useState<Partner[]>([]);

  useEffect(() => {
    fetchPartners().then(setPartners);
  }, []);

  const tripled = [...partners, ...partners, ...partners];

  return (
    <section className="py-14 bg-[#F6F8FC] border-y border-[#E4E9F2] overflow-hidden">
      <p className="text-center text-[10px] font-bold text-[#8896AB] uppercase tracking-[0.18em] mb-8">
        Trusted by leading organizations across India
      </p>
      <div className="relative">
        <div className="flex animate-marquee gap-16" style={{ width: "max-content" }}>
          {tripled.map((p, i) => (
            <div key={`${p.name}-${i}`} className="shrink-0 flex items-center px-4">
              <span className="font-display font-bold text-[#CBD5E1] hover:text-[#3D4A63] text-xl tracking-tight transition-colors duration-300 whitespace-nowrap cursor-default select-none">
                {p.name}
              </span>
            </div>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F6F8FC] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#F6F8FC] to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}
