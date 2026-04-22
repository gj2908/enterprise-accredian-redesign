import { Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Solutions: [
    { label: "Learning Programs", href: "#programs" },
    { label: "Analytics Dashboard", href: "#features" },
    { label: "Cohort Learning", href: "#features" },
    { label: "Custom Curriculum", href: "#features" },
    { label: "Integrations", href: "#features" },
  ],
  Company: [
    { label: "About Accredian", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  Resources: [
    { label: "Case Studies", href: "#testimonials" },
    { label: "Whitepapers", href: "#" },
    { label: "Webinars", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const socials = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter / X" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#050A18] text-slate-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="relative h-9 w-[156px] sm:w-[176px] mb-5">
              <Image
                src="/logo.webp"
                alt="Accredian"
                fill
                priority
                sizes="(min-width: 640px) 176px, 156px"
                className="object-contain object-left"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              Empowering organizations to build future-ready teams through structured,
              outcome-driven learning programs.
            </p>
            <div className="space-y-2.5 mb-6">
              {[
                { icon: Mail, text: "enterprise@accredian.com" },
                { icon: Phone, text: "+91 99100 00000" },
                { icon: MapPin, text: "Bengaluru, Karnataka, India" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm text-slate-400">
                  <Icon className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#0057FF] flex items-center justify-center transition-all duration-200 group border border-white/10 hover:border-[#0057FF]"
                >
                  <s.icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-4 font-display">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-slate-200 text-sm transition-colors duration-150 hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-3 flex-wrap">
              {["ISO 27001", "SOC 2 Type II", "GDPR Compliant"].map((cert) => (
                <span key={cert} className="inline-flex items-center gap-1.5 text-xs text-slate-500 border border-white/10 rounded-full px-3 py-1 bg-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D4AA]" />
                  {cert}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-600">
              &copy; {new Date().getFullYear()} Accredian. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
