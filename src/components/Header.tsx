import { Atom, Award, BookOpen, GraduationCap, Mail, MapPin, Menu, Phone, Sparkles, X } from 'lucide-react';
import React, { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "Our Courses", href: "#courses" },
    { label: "Interactive Physics Lab", href: "#interactive-physics-lab" },
    { label: "Practice Quiz", href: "#quiz-section" },
    { label: "Direct Inquiries", href: "#inquiry-section" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 80; // height of sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Banner Alert Strip */}
      <div className="bg-slate-950 text-slate-300 py-2 px-4 border-b border-white/5 text-xs text-center flex flex-col md:flex-row justify-center items-center gap-3 select-none">
        <span className="flex items-center gap-1.5 text-amber-400 font-medium font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          ADMISSIONS OPEN (Batch 2026-27)
        </span>
        <span className="hidden md:inline text-slate-600">|</span>
        <span className="flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5 text-blue-400" /> New Batches for IIT-JEE/NEET starting next Monday at our Gohana Center!
        </span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md shadow-sm z-50 transition-all border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Group */}
            <a href="#hero" className="flex items-center gap-3 group" onClick={(e) => handleScroll(e, '#hero')}>
              <div className="p-2.5 bg-blue-650 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-600/15 group-hover:scale-105 transition-all duration-300">
                <Atom className="w-6 h-6 animate-spin-slow text-amber-300" style={{ animationDuration: '8s' }} />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold font-display text-slate-900 tracking-tight flex items-center leading-none">
                  SHRUTI
                  <span className="text-blue-600 ml-1">PHYSICS</span>
                </h1>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5 font-mono">
                  CLASSES • GOHANA
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50/40 transition-all"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* CTA Helpline and hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="#inquiry-section"
                onClick={(e) => handleScroll(e, '#inquiry-section')}
                className="hidden sm:inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md active:scale-95"
              >
                <GraduationCap className="w-4 h-4 text-amber-400" />
                Book Trial Slot
              </a>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-all"
                aria-label="Toggle Navigation Control"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-2.5 shadow-inner">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-all"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#inquiry-section"
              onClick={(e) => handleScroll(e, '#inquiry-section')}
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl text-base font-semibold transition-all shadow-md"
            >
              Apply Free Trial Lecture
            </a>
          </div>
        )}
      </header>
    </>
  );
}
