"use client";

import { useEffect, useState } from "react";
import { fetchPricingTiers, type PricingTier } from "@/lib/api";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div
      className={`relative rounded-2xl border p-7 flex flex-col transition-all duration-300 ${
        tier.highlighted
          ? "bg-[#0057FF] border-[#0057FF] shadow-brand-lg scale-[1.02]"
          : "bg-white border-[#E4E9F2] hover:border-[#0057FF]/20 hover:shadow-brand-md"
      }`}
    >
      {tier.highlighted && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
          <Sparkles className="w-3 h-3" />
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className={`font-display font-bold text-xl mb-1 ${tier.highlighted ? "text-white" : "text-[#0A0F1E]"}`}>
          {tier.name}
        </h3>
        <p className={`text-sm ${tier.highlighted ? "text-[#ADCAFF]" : "text-[#3D4A63]"}`}>
          {tier.description}
        </p>
      </div>

      <div className="mb-6">
        <p className={`font-display font-bold text-3xl ${tier.highlighted ? "text-white" : "text-[#0A0F1E]"}`}>
          {tier.price}
        </p>
        <p className={`text-xs mt-1 ${tier.highlighted ? "text-[#85AFFF]" : "text-[#8896AB]"}`}>
          {tier.billing}
        </p>
      </div>

      <ul className="space-y-3 flex-1 mb-8">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${tier.highlighted ? "text-[#85AFFF]" : "text-[#00D4AA]"}`} />
            <span className={`text-sm ${tier.highlighted ? "text-[#D6E4FF]" : "text-[#3D4A63]"}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
          tier.highlighted
            ? "bg-white text-[#0057FF] hover:bg-[#EBF1FF]"
            : "bg-[#0057FF] text-white hover:bg-[#003CB3] shadow-brand-sm hover:shadow-brand-md"
        }`}
      >
        {tier.cta}
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}

export default function PricingSection() {
  const [tiers, setTiers] = useState<PricingTier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPricingTiers().then((data) => { setTiers(data); setLoading(false); });
  }, []);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">
            <span className="w-1 h-4 bg-[#0057FF] rounded-full" />
            Pricing
          </span>
          <h2 className="section-title">Flexible plans for every organization</h2>
          <p className="section-subtitle">
            All plans are custom-quoted to your headcount, program mix, and integration needs.
            Contact us for a tailored proposal.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#E4E9F2] p-7 animate-pulse">
                <div className="h-5 bg-[#F6F8FC] rounded-full w-1/3 mb-2" />
                <div className="h-3 bg-[#F6F8FC] rounded-full w-2/3 mb-6" />
                <div className="h-8 bg-[#F6F8FC] rounded-full w-1/4 mb-1" />
                <div className="h-3 bg-[#F6F8FC] rounded-full w-1/3 mb-6" />
                <div className="space-y-2.5">
                  {[...Array(5)].map((_, j) => <div key={j} className="h-3 bg-[#F6F8FC] rounded-full" />)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {tiers.map((tier) => <PricingCard key={tier.id} tier={tier} />)}
          </div>
        )}

        <p className="text-center text-xs text-[#8896AB] mt-10">
          All plans include a 30-day pilot period. No lock-in before pilot completion. Need something different?{" "}
          <a href="#contact" className="text-[#0057FF] hover:underline font-semibold">Talk to us.</a>
        </p>
      </div>
    </section>
  );
}
