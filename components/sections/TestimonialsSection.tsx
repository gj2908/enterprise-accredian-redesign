"use client";

import { useEffect, useState } from "react";
import { fetchTestimonials, type Testimonial } from "@/lib/api";
import { Quote } from "lucide-react";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E4E9F2] p-7 flex flex-col gap-5 hover:border-[#0057FF]/20 hover:shadow-brand-md transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <Quote className="w-7 h-7 text-[#ADCAFF] shrink-0" />
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
      <p className="text-[#3D4A63] text-sm leading-relaxed flex-1">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-[#E4E9F2]">
        <div className="w-10 h-10 rounded-full bg-[#EBF1FF] flex items-center justify-center shrink-0 group-hover:bg-[#D6E4FF] transition-colors">
          <span className="text-[#0057FF] font-bold text-sm">{testimonial.initials}</span>
        </div>
        <div>
          <p className="font-semibold text-[#0A0F1E] text-sm">{testimonial.name}</p>
          <p className="text-[#8896AB] text-xs">{testimonial.role} &middot; {testimonial.company}</p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials().then((data) => { setTestimonials(data); setLoading(false); });
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-[#F6F8FC] border-y border-[#E4E9F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">
            <span className="w-1 h-4 bg-[#0057FF] rounded-full" />
            Customer Stories
          </span>
          <h2 className="section-title">What enterprise leaders say</h2>
          <p className="section-subtitle">
            Hear from L&D heads, CHROs, and VP Engineering who have deployed Accredian at scale.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#E4E9F2] p-7 animate-pulse">
                <div className="w-7 h-7 bg-[#F6F8FC] rounded mb-5" />
                <div className="space-y-2 mb-5">
                  {[...Array(3)].map((_, j) => <div key={j} className="h-3 bg-[#F6F8FC] rounded-full" />)}
                </div>
                <div className="h-px bg-[#E4E9F2] mb-4" />
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F6F8FC]" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3 bg-[#F6F8FC] rounded-full w-24" />
                    <div className="h-2.5 bg-[#F6F8FC] rounded-full w-32" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => <TestimonialCard key={t.id} testimonial={t} />)}
          </div>
        )}
      </div>
    </section>
  );
}
