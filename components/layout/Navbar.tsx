"use client";

import { useState, useEffect } from "react";
import {
  Menu, X, ChevronDown, BookOpen, BarChart3, Users, Layers, ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const solutions = [
  { icon: BookOpen, label: "Learning Programs", description: "Curated tracks across tech, business & design", href: "#programs" },
  { icon: BarChart3, label: "Analytics Dashboard", description: "Real-time insights on learner progress", href: "#features" },
  { icon: Users, label: "Cohort Learning", description: "Peer-driven accountability and collaboration", href: "#features" },
  { icon: Layers, label: "Custom Curriculum", description: "Bespoke programs aligned to your goals", href: "#features" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Why Accredian", href: "#why" },
    { label: "Programs", href: "#programs" },
    { label: "Pricing", href: "#pricing" },
    { label: "Case Studies", href: "#testimonials" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E4E9F2] shadow-sm"
          : "bg-white/90 backdrop-blur-sm border-b border-[#E4E9F2]/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative h-9 w-[156px] sm:w-[176px] shrink-0">
              <Image
                src="/logo.webp"
                alt="Accredian"
                fill
                priority
                sizes="(min-width: 640px) 176px, 156px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <div className="relative">
              <button
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                className="flex items-center gap-1 text-[#3D4A63] hover:text-[#0A0F1E] font-medium text-sm px-3.5 py-2 rounded-lg hover:bg-[#F6F8FC] transition-colors"
              >
                Solutions
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""}`} />
              </button>
              {solutionsOpen && (
                <div className="absolute top-full left-0 mt-2 w-76 bg-white rounded-2xl border border-[#E4E9F2] shadow-xl p-2 z-50" style={{ width: "288px" }}>
                  {solutions.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setSolutionsOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F6F8FC] transition-colors group"
                    >
                      <div className="w-9 h-9 bg-[#EBF1FF] rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#D6E4FF] transition-colors">
                        <item.icon className="w-4 h-4 text-[#0057FF]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#0A0F1E]">{item.label}</p>
                        <p className="text-xs text-[#8896AB] mt-0.5">{item.description}</p>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link text-[#3D4A63] hover:text-[#0A0F1E] font-medium text-sm px-3.5 py-2 rounded-lg hover:bg-[#F6F8FC] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#contact" className="text-[#3D4A63] hover:text-[#0A0F1E] font-medium text-sm transition-colors px-2">
              Sign In
            </a>
            <a href="#contact" className="btn-primary shadow-brand-sm">
              Get a Demo
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-[#3D4A63] hover:text-[#0A0F1E] rounded-lg hover:bg-[#F6F8FC] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4E9F2] bg-white">
          <nav className="px-6 py-4 flex flex-col gap-1">
            <p className="text-[10px] font-bold text-[#8896AB] uppercase tracking-[0.15em] mb-2">Solutions</p>
            {solutions.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F6F8FC] text-[#3D4A63] text-sm font-medium transition-colors"
              >
                <item.icon className="w-4 h-4 text-[#0057FF]" />
                {item.label}
              </a>
            ))}
            <div className="h-px bg-[#E4E9F2] my-2" />
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#F6F8FC] text-[#3D4A63] text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a href="#contact" className="btn-primary w-full justify-center">
                Get a Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
