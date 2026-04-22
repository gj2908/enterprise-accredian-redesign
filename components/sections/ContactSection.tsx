"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send, Phone, Mail, Calendar, ArrowRight } from "lucide-react";

const teamSizes = [
  "1–50 employees",
  "51–200 employees",
  "201–500 employees",
  "501–1000 employees",
  "1000+ employees",
];

const contactPoints = [
  { icon: Phone, label: "Call us", value: "+91 99100 00000", sub: "Mon–Fri, 9am–6pm IST" },
  { icon: Mail, label: "Email us", value: "enterprise@accredian.com", sub: "Reply within 4 business hours" },
  { icon: Calendar, label: "Book a demo", value: "calendar.accredian.com", sub: "30-minute discovery call" },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", company: "", teamSize: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.company || !form.teamSize) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setForm({ name: "", email: "", company: "", teamSize: "", message: "" });
      } else {
        setError(result.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#F6F8FC] border-t border-[#E4E9F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left */}
          <div>
            <span className="section-label">
              <span className="w-1 h-4 bg-[#0057FF] rounded-full" />
              Get In Touch
            </span>
            <h2 className="section-title mb-4">
              Let&apos;s build your
              <br />learning strategy
            </h2>
            <p className="text-[#3D4A63] text-base leading-relaxed mb-10">
              Fill in the form and an Accredian enterprise consultant will reach out within one
              business day to understand your needs and walk you through the platform.
            </p>

            <div className="space-y-4 mb-10">
              {contactPoints.map((cp) => (
                <div key={cp.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-[#EBF1FF] rounded-xl flex items-center justify-center shrink-0">
                    <cp.icon className="w-4 h-4 text-[#0057FF]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#8896AB] font-medium">{cp.label}</p>
                    <p className="text-[#0A0F1E] font-semibold text-sm">{cp.value}</p>
                    <p className="text-[#8896AB] text-xs">{cp.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-[#E4E9F2] rounded-2xl p-6 bg-white">
              <p className="text-[10px] font-bold text-[#8896AB] uppercase tracking-[0.15em] mb-4">What happens next</p>
              <ol className="space-y-3">
                {[
                  "A consultant reviews your submission within 24 hours",
                  "We schedule a 30-min discovery call at your convenience",
                  "You receive a tailored proposal with program recommendations",
                  "Pilot cohort launches within 2 weeks of sign-off",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#3D4A63]">
                    <span className="w-5 h-5 rounded-full bg-[#EBF1FF] border border-[#ADCAFF] text-[#0057FF] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-sm p-8">
            {success ? (
              <div className="flex flex-col items-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#E6FBF7] flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#00D4AA]" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#0A0F1E] mb-2">Enquiry Received</h3>
                <p className="text-[#3D4A63] text-sm max-w-xs">
                  Thank you! A member of our enterprise team will reach out within one business day.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-6 text-[#0057FF] text-sm hover:underline font-medium"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display font-bold text-[#0A0F1E] text-xl mb-6">Request a Demo</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3D4A63] mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="Priya Mehta"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3D4A63] mb-1.5">
                      Work Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="priya@company.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3D4A63] mb-1.5">
                      Company Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text" name="company" value={form.company} onChange={handleChange}
                      placeholder="Infosys"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3D4A63] mb-1.5">
                      Team Size <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="teamSize" value={form.teamSize} onChange={handleChange}
                      className="input-field appearance-none"
                    >
                      <option value="">Select size</option>
                      {teamSizes.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block text-xs font-semibold text-[#3D4A63] mb-1.5">
                    Message <span className="text-[#8896AB] font-normal">(optional)</span>
                  </label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange} rows={3}
                    placeholder="Tell us about your current learning challenges or program goals..."
                    className="input-field resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-500 text-xs mb-4 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit" disabled={loading}
                  className="w-full btn-primary justify-center py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" />Submitting...</>
                  ) : (
                    <><Send className="w-4 h-4" />Request Demo</>
                  )}
                </button>

                <p className="text-xs text-[#8896AB] text-center mt-4">
                  By submitting, you agree to our{" "}
                  <a href="#" className="underline hover:text-[#3D4A63]">Privacy Policy</a>. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
