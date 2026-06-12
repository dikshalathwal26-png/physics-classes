import React, { useState, useEffect } from 'react';
import { Send, Phone, MessageSquare, ClipboardCheck, Trash2, ShieldCheck, HelpCircle } from 'lucide-react';
import { Inquiry } from '../types';

export default function InquiryForm() {
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [className, setClassName] = useState('Class 11');
  const [targetExam, setTargetExam] = useState('JEE Mains + Advanced');
  const [message, setMessage] = useState('');
  
  const [pastInquiries, setPastInquiries] = useState<Inquiry[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  // Load inquiries from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('shruti_physics_inquiries');
      if (saved) {
        setPastInquiries(JSON.parse(saved));
      } else {
        // Seed initial mock enquiry to look premium & interactive immediately
        const initialMock: Inquiry[] = [
          {
            id: 'inq-seed-1',
            studentName: 'Aman Yadav',
            studentPhone: '+91 98765-XXXXX',
            className: 'Class 12',
            targetExam: 'JEE Mains + Advanced',
            message: 'Looking to join the test series for electrostatics and thermodynamics.',
            date: 'June 10, 2026',
            status: 'Contacted'
          },
          {
            id: 'inq-seed-2',
            studentName: 'Drisha Sharma',
            studentPhone: '+91 82345-XXXXX',
            className: 'Class 11',
            targetExam: 'NEET-UG',
            message: 'Wanted details about physical batch timing and weekly mechanics assignments.',
            date: 'June 11, 2026',
            status: 'Enrolled'
          }
        ];
        localStorage.setItem('shruti_physics_inquiries', JSON.stringify(initialMock));
        setPastInquiries(initialMock);
      }
    } catch (e) {
      console.error("Storage loading failed", e);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !studentPhone) return;

    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      studentName: studentName.trim(),
      studentPhone: studentPhone.trim(),
      className,
      targetExam,
      message: message.trim() || 'Requesting physical counseling or a free trial demo lecture.',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Pending'
    };

    const updated = [newInquiry, ...pastInquiries];
    setPastInquiries(updated);
    localStorage.setItem('shruti_physics_inquiries', JSON.stringify(updated));

    setSubmittedName(studentName);
    setIsSuccess(true);
    
    // Clear inputs
    setStudentName('');
    setStudentPhone('');
    setMessage('');

    // Revert success notification banner after 6 seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 6000);
  };

  const deleteInquiry = (id: string) => {
    const updated = pastInquiries.filter(item => item.id !== id);
    setPastInquiries(updated);
    localStorage.setItem('shruti_physics_inquiries', JSON.stringify(updated));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Form (7 cols) */}
      <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-xl relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl"></div>

        <h3 className="text-2xl font-bold font-display text-slate-900 mb-2">
          Apply for Demo & Trial Classes
        </h3>
        <p className="text-slate-500 text-sm mb-6">
          Submit details below. Shruti Ma'am or our Gohana academic counselor will reach out to schedule an orientation discussion.
        </p>

        {isSuccess && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800 transition-all flex items-start gap-3">
            <ClipboardCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold">Application Record Saved!</p>
              <p className="text-emerald-700 text-xs mt-1">
                Thank you <span className="font-semibold">{submittedName}</span>. Your slot for physical classroom counseling in Gohana has been locked. Trial study material is being prepared!
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Student Name *</label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Rohit Kumar"
                className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl py-2.5 px-4 text-sm text-slate-800 transition-all outline-none"
              />
            </div>

            {/* Student Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Phone Number *</label>
              <input
                type="tel"
                required
                value={studentPhone}
                onChange={(e) => setStudentPhone(e.target.value)}
                placeholder="e.g. +91 99990-12345"
                className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl py-2.5 px-4 text-sm text-slate-800 transition-all outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Class Stream Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Current Class</label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl py-2.5 px-3 text-sm text-slate-800 transition-all outline-none"
              >
                <option value="Class 11">Class 11 (Intermediate 1st Yr)</option>
                <option value="Class 12">Class 12 (Intermediate 2nd Yr)</option>
                <option value="Dropper / Repeat">Dropper / Re-Attempt Batch</option>
                <option value="Foundation (9th-10th)">Foundation (9th & 10th)</option>
              </select>
            </div>

            {/* Target Exam Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Target Milestone Goal</label>
              <select
                value={targetExam}
                onChange={(e) => setTargetExam(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl py-2.5 px-3 text-sm text-slate-800 transition-all outline-none"
              >
                <option value="JEE Mains + Advanced">IIT-JEE (Mains & Advanced)</option>
                <option value="NEET-UG">NEET (Medical UG Entrance)</option>
                <option value="CBSE Boards Only">CBSE Board Exam High Percentile</option>
                <option value="Olympiads / NTSE">Olympiads, NTSE & Foundation</option>
              </select>
            </div>
          </div>

          {/* Messages */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Message or Specific Doubt (Optional)</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. I face difficulties visualizing rotational dynamics concepts. Any specialized batch available?"
              className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl py-2.5 px-4 text-sm text-slate-850 transition-all outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-xl transition-all shadow-md shadow-blue-600/10 flex items-center justify-center gap-2 cursor-pointer text-sm"
          >
            <Send className="w-4 h-4" />
            Submit Request slot
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500">
          <ShieldCheck className="w-4.5 h-4.5 text-blue-500 shrink-0" />
          <span>Privacy Guaranteed: We never engage in telemarketing. Information is exclusively utilized for Shruti Physics Gohana admissions counseling.</span>
        </div>
      </div>

      {/* Right Inquiry Ledger (5 cols) */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div className="bg-slate-905 bg-slate-950 text-white p-6 rounded-2xl shadow-xl h-full border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-bold font-display text-amber-400 flex items-center gap-2">
                <ClipboardCheck className="w-4 h-4 text-blue-400" />
                Live Application Ledger
              </h4>
              <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-bold uppercase">
                Persistent State
              </span>
            </div>
            
            <p className="text-slate-400 text-xs mb-4">
              Saved inquiries are cached locally in your browser. Feel free to register several trial runs to test state transitions.
            </p>

            <div className="space-y-3.5 max-h-[310px] overflow-y-auto pr-1">
              {pastInquiries.length === 0 ? (
                <div className="text-center py-10 border border-dashed border-slate-800 rounded-xl">
                  <p className="text-slate-500 text-xs">No local applications found.</p>
                </div>
              ) : (
                pastInquiries.map((inq) => {
                  let badgeColor = "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20";
                  if (inq.status === 'Contacted') badgeColor = "bg-blue-500/10 text-blue-400 border border-blue-500/20";
                  if (inq.status === 'Enrolled') badgeColor = "bg-green-55px bg-green-500/10 text-emerald-400 border border-emerald-500/20";

                  return (
                    <div key={inq.id} className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-300 relative group transition-all hover:border-slate-700">
                      <button
                        onClick={() => deleteInquiry(inq.id)}
                        className="absolute top-2 right-2 text-slate-600 hover:text-rose-450 hover:text-rose-400 rounded p-1 transition-all"
                        title="Delete application entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="text-xs font-bold text-white pr-6">{inq.studentName}</div>
                      
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                        <span>{inq.className}</span>
                        <span>•</span>
                        <span className="text-amber-400">{inq.targetExam}</span>
                      </div>

                      <p className="text-[11px] text-slate-400 italic mt-2 line-clamp-2 bg-slate-950 p-2 rounded">
                        "{inq.message}"
                      </p>

                      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-800 text-[10px]">
                        <span className="text-slate-500 font-mono">{inq.date}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${badgeColor}`}>
                          {inq.status}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
            <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-green-400" />
              Direct Center Helpline:
            </h5>
            <p className="text-slate-300 text-sm font-semibold tracking-wide font-mono mt-1">+91 94165-27339</p>
            <p className="text-slate-500 text-[10px] mt-0.5">Physical Center: Gohana Bus Stand Road, Opposite Civil Hospital, Gohana, Haryana</p>
          </div>
        </div>
      </div>
    </div>
  );
}
