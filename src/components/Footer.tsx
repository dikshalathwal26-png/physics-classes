import React from 'react';
import { Atom, Compass, Mail, MapPin, Phone, GraduationCap, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleArrowScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 85; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 mt-20 border-t border-slate-900 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-650 bg-blue-600 text-white rounded-lg">
                <Atom className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="text-white font-bold font-display text-lg tracking-tight leading-none">
                  SHRUTI PHYSICS
                </h3>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                  Classes • Gohana
                </p>
              </div>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed">
              Empowering Haryana's young minds with conceptual depth, ultimate physical visualization tools, and logical problem-solving strategies. We do not support rote-learning.
            </p>

            <div className="pt-2 text-xs text-slate-500 font-mono">
              Founder & HOD: <span className="text-amber-400 font-bold block mt-0.5">Shruti Lathwal (M.Sc. Physics)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold font-display text-sm tracking-widest uppercase mb-4 text-amber-400">
              Quick Portals
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: "Elite Board Masterclass", href: "#courses" },
                { label: "Interactive Physics Sandbox", href: "#interactive-physics-lab" },
                { label: "Practice Conceptual Quiz", href: "#quiz-section" },
                { label: "Direct Enrollment Inquiry", href: "#inquiry-section" },
                { label: "Student Testimonials", href: "#testimonials" }
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href} 
                    onClick={(e) => handleArrowScroll(e, link.href)}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>→</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Values */}
          <div>
            <h4 className="text-white font-semibold font-display text-sm tracking-widest uppercase mb-4 text-blue-400">
              Ma'am's Pillars
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex gap-2">
                <span className="text-emerald-400 font-bold">1.</span>
                <div>
                  <span className="text-white font-semibold block">Visualization Over Memory</span>
                  Interactive simulations allow children to feel mathematical formulas live.
                </div>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400 font-bold">2.</span>
                <div>
                  <span className="text-white font-semibold block">Strict Numerical Rigor</span>
                  Daily micro-assignments containing standard multi-conceptual doubts.
                </div>
              </li>
            </ul>
          </div>

          {/* Reach Us Column */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold font-display text-sm tracking-widest uppercase text-amber-400">
              Reach Gohana Hub
            </h4>
            
            <div className="space-y-3 text-xs">
              <a 
                href="https://maps.google.com/?q=Gohana" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-start gap-2.5 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Center Address:</strong><br />
                  Gohana Bus Stand Road,<br />
                  Opposite Civil Hospital,<br />
                  Gohana (Sonepat), Haryana - 131301
                </span>
              </a>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-green-400 shrink-0" />
                <span className="font-mono">+91 94165-27339</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">shruti.phys.gohana@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-505 text-slate-400 gap-4">
          <p>© {currentYear} Shruti Physics Classes Gohana. All Rights Reserved.</p>
          <div className="flex gap-4 text-slate-500 font-mono text-[10px]">
            <span>Designed with precision</span>
            <span>•</span>
            <span>Success through Concepts</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
