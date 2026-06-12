import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import InteractiveLab from './components/InteractiveLab';
import PracticeQuiz from './components/PracticeQuiz';
import InquiryForm from './components/InquiryForm';
import { COURSES, TESTIMONIALS } from './data';
import { 
  Atom, 
  Award, 
  BookOpen, 
  Clock, 
  Users, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Quote, 
  ShieldAlert, 
  CheckCircle2, 
  Compass, 
  HelpCircle,
  GraduationCap
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const keyLegacies = [
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Micro-Batch Focus",
      desc: "Maximum 25 students per classroom batch ensuring deep personal query resolution for every child."
    },
    {
      icon: <Atom className="w-6 h-6 text-amber-500" />,
      title: "Interactive Sandbox",
      desc: "Mathematical kinematics and electromagnetic formulas backed by live custom-developed simulations."
    },
    {
      icon: <Award className="w-6 h-6 text-emerald-500" />,
      title: "Unrivaled Gohana Track",
      desc: "Year after year yielding spectacular boards percentages and medical/engineering admissions."
    },
    {
      icon: <Clock className="w-6 h-6 text-purple-500" />,
      title: "24/7 Doubt Desk",
      desc: "Personal WhatsApp query portal with live step-by-step whiteboard explanations directly by HOD."
    }
  ];

  const handleCTA = () => {
    const el = document.getElementById('inquiry-section');
    if (el) {
      const topOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased scroll-smooth selection:bg-blue-150 selection:text-blue-900">
      
      {/* Page Header */}
      <Header />

      {/* Hero Section Container */}
      <section id="hero" className="relative bg-white pt-10 pb-16 md:py-24 overflow-hidden border-b border-slate-100">
        {/* Abstract physical vectors background */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] select-none pointer-events-none hidden lg:block">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="10" y1="20" x2="90" y2="80" stroke="#000000" strokeWidth="1" strokeDasharray="3" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="#000000" strokeWidth="0.5" />
            <path d="M 10 90 Q 50 10 90 90" fill="none" stroke="#000000" strokeWidth="0.5" />
          </svg>
        </div>
        
        {/* Visual blur highlights */}
        <div className="absolute top-1/4 left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none select-none"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none select-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 font-bold tracking-wider text-xs uppercase rounded-full border border-blue-100 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                Gohana's Definitive Physics Center
              </span>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] text-slate-900 tracking-tight">
                Unlock the Core <br />
                Laws of <span className="text-blue-600 relative inline-block">
                  Physics
                  <span className="absolute left-0 bottom-1.5 w-full h-3 bg-blue-100/70 -z-10 rounded"></span>
                </span> with Clarity.
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                Memorizing equations leads to exam fear. Our unique physical visualization methodology connects mathematical symbols back to life, turning hard JEE, NEET, and Board concepts into high performance scores.
              </p>

              {/* Physical core bullet badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-slate-700 text-sm">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <span>Interactive Physics Lab Simulators</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <span>Doubt Clearance directly by HOD</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <span>NCERT Mastery + Analytical Sheets</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <span>Gohana physical batch classes</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={handleCTA}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-600/20 text-center transition-all hover:translate-y-[-2px] flex items-center justify-center gap-2 cursor-pointer text-base"
                >
                  <GraduationCap className="w-5 h-5 text-amber-400" />
                  Book Free Orientation Slot
                </button>
                <a
                  href="#interactive-physics-lab"
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-semibold px-8 py-4 rounded-xl text-center transition-all flex items-center justify-center gap-2 text-base"
                >
                  <span>Launch Physics lab</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </a>
              </div>

              {/* Trust Badge / Footnotes */}
              <div className="pt-6 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-9 h-9 rounded-full bg-blue-600 border-2 border-white text-white font-bold text-center flex items-center justify-center text-xs">98</div>
                  <div className="w-9 h-9 rounded-full bg-amber-500 border-2 border-white text-slate-950 font-bold text-center flex items-center justify-center text-xs">172</div>
                  <div className="w-9 h-9 rounded-full bg-slate-900 border-2 border-white text-emerald-400 font-bold text-center flex items-center justify-center text-xs font-mono">IIT</div>
                </div>
                <p className="text-xs text-slate-500 max-w-sm leading-tight">
                  Trusted by local state board toppers and national level JEE-NEET medical aspirants across Sonepat district.
                </p>
              </div>

            </div>

            {/* Right Interactive Card Column */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-amber-500 opacity-20 blur-xl"></div>
              
              <div className="relative bg-slate-900 text-white p-6 md:p-8 rounded-2xl shadow-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 py-1 px-2.5 bg-slate-800 rounded">
                    Batch Orientation Update
                  </span>
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse" title="Immediate Openings Available"></span>
                </div>

                <div className="space-y-5">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 border-l-4 border-l-blue-500">
                    <h4 className="text-sm font-bold text-slate-200">Weekly Diagnostic Assessment</h4>
                    <p className="text-slate-400 text-xs mt-1">Every Sunday at 9:00 AM at the physical Gohana classroom center. Detailed doubt sheets distributed instantly.</p>
                  </div>
                  
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 border-l-4 border-l-amber-500">
                    <h4 className="text-sm font-bold text-slate-200">Formula Sheets Worksheets</h4>
                    <p className="text-slate-400 text-xs mt-1">Class-wise compiled core booklets covering derivation templates and standard numerical matrices.</p>
                  </div>

                  <div className="p-4 bg-blue-950 border border-blue-900 rounded-xl text-center space-y-2">
                    <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">Direct Center Query helpline</p>
                    <p className="text-lg md:text-xl font-extrabold text-white font-mono leading-none tracking-wider">+91 94165-27339</p>
                    <p className="text-[10px] text-blue-300">Talk directly to Shruti Ma'am regarding course outline details.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Numbers / Impact Stats Section */}
      <section className="bg-slate-900 text-white py-12 select-none border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="space-y-1 py-4 md:py-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-display text-blue-400 font-mono">10+ Years</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">Academic Legacy</div>
            </div>
            <div className="space-y-1 py-4 md:py-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-display text-amber-400 font-mono">98/100</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">Top CBSE Physics Score</div>
            </div>
            <div className="space-y-1 py-4 md:py-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-display text-emerald-400 font-mono">500+</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">Successful Engineers/Doctors</div>
            </div>
            <div className="space-y-1 py-4 md:py-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-display text-purple-400 font-mono">25 Max</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">Student Peer batch Limit</div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars / Advantages */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-600 font-bold tracking-wider text-xs uppercase px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100 inline-block mb-3">
            Core Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900">
            Why Gohana Students Excel at Shruti Physics
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            We focus heavily on visual physical intuitions, which builds unbreakable confidence to tackle tough multiple-choice question formats.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14 text-left">
            {keyLegacies.map((adv, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md hover:translate-y-[-2px] flex flex-col justify-between">
                <div>
                  <div className="p-3 bg-slate-50 rounded-xl inline-block mb-4 border border-slate-100">
                    {adv.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 font-display mb-2">{adv.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{adv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Director Message Profile Card */}
      <section className="py-16 bg-white border-y border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl border border-slate-800">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl -z-0"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* Profile Illustration / Mockup circle */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-blue-600 to-amber-500 p-1.5 shadow-2xl shrink-0">
                  <div className="w-full h-full bg-slate-900 rounded-full flex flex-col items-center justify-center text-center p-4">
                    <Atom className="w-12 h-12 text-amber-400 animate-spin-slow mb-2" />
                    <span className="text-white font-bold block text-sm font-display leading-tight">Shruti Lathwal</span>
                    <span className="text-xs text-slate-400 font-mono mt-1">Founder & HOD</span>
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mt-0.5">M.Sc. Physics</span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="lg:col-span-8 space-y-5 text-left">
                <span className="text-xs uppercase font-bold text-amber-400 tracking-widest font-mono block">Direct Classroom Mentorship</span>
                
                <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-100">
                  "Physics is the poetry of nature written in mathematical rules."
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                  "At our physical Gohana classes, we eliminate the traditional math fear. I instruct students to first interact with systems physically—visualizing how angular velocity impacts radial tension, or why Lenz's law enforces induction thresholds. Once the physical logic clicks, setting up the coordinate equations becomes straightforward. I welcome you to join our micro-batches to experience real learning."
                </p>

                <div className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-slate-400">
                  <div>
                    <span className="text-slate-200 font-bold block text-sm">Shruti Lathwal</span>
                    <span>HOD Physics, Gohana center</span>
                  </div>
                  <div className="py-1 px-3 bg-slate-905 border border-slate-800 rounded text-slate-300 bg-slate-900">
                    Former Academic Head at Elite Sonepat Forums
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Offered Grid */}
      <section id="courses" className="py-24 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-bold tracking-wider text-xs uppercase px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100 inline-block mb-3">
              Academic Curriculums
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900">
              Structured Batches Designed for Excellence
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
              Choose the program aligned with your career goals. We systematically cover NCERT foundations and elevate standard techniques for national levels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => (
              <div 
                key={course.id} 
                onClick={() => setSelectedCourseId(selectedCourseId === course.id ? null : course.id)}
                className={`bg-white rounded-2xl border p-6 shadow-sm transition-all duration-300 cursor-pointer flex flex-col justify-between group hover:shadow-md ${
                  selectedCourseId === course.id 
                    ? 'border-blue-600 ring-2 ring-blue-600/10 scale-[1.01]' 
                    : 'border-slate-150 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-mono font-bold bg-blue-55px bg-blue-50 text-blue-600 py-1 px-2.5 border border-blue-100 rounded-full uppercase">
                      {course.duration}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-amber-500 transition-colors">
                      {selectedCourseId === course.id ? 'Tap to Close' : 'Click to Expand'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-slate-900 group-hover:text-blue-600 transition-colors">{course.name}</h3>
                  <p className="text-slate-500 text-xs mt-1.5 font-medium">{course.target}</p>
                  <p className="text-slate-650 text-slate-600 text-sm mt-3.5 leading-relaxed">{course.description}</p>

                  {/* Highlights expandable list */}
                  <div className={`mt-5 pt-4 border-t border-slate-100 space-y-2 transition-all ${
                    selectedCourseId === course.id ? 'block' : 'hidden'
                  }`}>
                    <p className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono mb-2 text-amber-500">Core Highlights:</p>
                    {course.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-800">
                  <span className="font-semibold text-slate-505 text-slate-500">Demo Sessions Avbl</span>
                  <span className="font-bold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Reserve Seat <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Physics Interactive Simulation Section */}
      <section className="py-20 bg-white">
        <div id="interactive-physics-lab" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveLab />
        </div>
      </section>

      {/* Practice Assessment Quiz Section */}
      <section id="quiz-section" className="py-20 bg-slate-50 border-y border-slate-25px border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PracticeQuiz />
        </div>
      </section>

      {/* Testimonials Hub Section */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-600 font-bold tracking-wider text-xs uppercase px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100 inline-block mb-3">
            Local Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900">
            Approved by Gohana Toppers & Parents
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Read how young minds transformed their physical understanding to gain outstanding boards and competition benchmarks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 text-left">
            {TESTIMONIALS.map((test) => (
              <div key={test.id} className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm relative group hover:border-slate-200 transition-colors flex flex-col justify-between">
                <Quote className="absolute top-4 right-4 text-slate-200 w-12 h-12 -z-0" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-150 rounded">
                      {test.score}
                    </span>
                    <span className="text-xs font-semibold text-slate-40 tracking-wider text-slate-400 font-mono">
                      {test.year}
                    </span>
                  </div>

                  <p className="text-slate-650 text-slate-600 text-sm italic leading-relaxed mt-4">
                    "{test.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between relative z-10">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 font-display">{test.name}</h4>
                    <p className="text-[11px] text-[#2563eb] font-semibold">{test.achievement}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                    {test.name[0]}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Inquiries & physical admissions details */}
      <section id="inquiry-section" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold tracking-wider text-xs uppercase px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100 inline-block">
              Registration Form
            </span>
            <h2 className="text-3xl font-bold font-display text-slate-900 mt-2">
              Begin Your Physics Journey With Us
            </h2>
            <p className="text-slate-500 text-sm mt-1 max-w-xl mx-auto">
              Fill out the fast inquiry ledger below to schedule physical counselling and book your free conceptual lecture slot.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>

      {/* Bottom Footer block */}
      <Footer />

    </div>
  );
}
