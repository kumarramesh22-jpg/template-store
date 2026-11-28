import React, { useState } from 'react';
import {
  MapPin,
  CheckCircle,
  MessageCircle,
  Clock,
  Award,
  ArrowRight,
} from 'lucide-react';

// ==========================================
// 1. EDIT ONLY THIS SECTION FOR EACH CLIENT
// ==========================================
const CLIENT_DATA = {
  category: 'coaching', // "coaching" | "clinic" | "business"
  themeColor: 'bg-blue-600', // Try: "bg-blue-600", "bg-emerald-600", "bg-orange-600"
  textAccent: 'text-blue-600',
  businessName: 'Apex Achievers Academy',
  tagline:
    'Best Coaching for SSC, Banking, EAMCET & School Maths in Hanamkonda',
  phone: '919876543210', // Client's WhatsApp number with 91
  address: 'Main Road, Subedari, Hanamkonda, Telangana',
  timings: 'Mon - Sat: 7:00 AM – 8:00 PM',
  offerBadge: 'Admissions Open for 2026–27 Batch • Free Demo Class',
  services: [
    {
      title: 'Arithmetic & Reasoning',
      desc: 'Shortcut tricks & daily speed tests for competitive exams.',
      price: '₹4,500 / Course',
    },
    {
      title: 'Class 8–10 Foundation',
      desc: 'Complete CBSE & State Board Maths & Science mastery.',
      price: '₹1,500 / Month',
    },
    {
      title: 'EAMCET / Polytechnic',
      desc: 'Intensive problem-solving sessions with weekly mock exams.',
      price: '₹8,000 / Term',
    },
  ],
  showQuiz: true, // Set true for Coaching Centers, false for Clinics/Shops
};

export default function App() {
  const [name, setName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [selectedService, setSelectedService] = useState(
    CLIENT_DATA.services[0].title
  );

  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizResult, setQuizResult] = useState(null);

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const message = `Hello ${CLIENT_DATA.businessName},%0A%0AMy Name: *${name}*%0APhone: *${userPhone}*%0AInterested In: *${selectedService}*%0A%0APlease share more details.`;
    window.open(`https://wa.me{CLIENT_DATA.phone}?text=${message}`, '_blank');
  };

  const checkQuiz = () => {
    if (quizAnswer.trim() === '24') {
      setQuizResult('correct');
    } else {
      setQuizResult('wrong');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Top Offer Bar */}
      <div
        className={`${CLIENT_DATA.themeColor} text-white text-center py-2 px-4 text-sm font-medium`}
      >
        {CLIENT_DATA.offerBadge}
      </div>

      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">
            {CLIENT_DATA.businessName}
          </h1>
          <a
            href={`https://wa.me{CLIENT_DATA.phone}`}
            target="_blank"
            rel="noreferrer"
            className={`${CLIENT_DATA.themeColor} text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 hover:opacity-90`}
          >
            <MessageCircle size={18} /> WhatsApp Us
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span
            className={`inline-block px-3 py-1 rounded-full bg-slate-200 ${CLIENT_DATA.textAccent} text-xs font-bold uppercase tracking-wider mb-4`}
          >
            Trusted Local Experts
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
            {CLIENT_DATA.tagline}
          </h2>
          <p className="text-slate-600 text-lg mb-6">
            Result-oriented guidance, personal attention, and proven track
            record. Book your slot online in 30 seconds.
          </p>
          <div className="space-y-2 text-sm text-slate-600 mb-8">
            <div className="flex items-center gap-2">
              <MapPin size={18} className={CLIENT_DATA.textAccent} />{' '}
              {CLIENT_DATA.address}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} className={CLIENT_DATA.textAccent} />{' '}
              {CLIENT_DATA.timings}
            </div>
          </div>
          <a
            href="#book"
            className={`inline-flex items-center gap-2 ${CLIENT_DATA.themeColor} text-white px-6 py-3.5 rounded-xl font-bold text-base shadow-lg hover:opacity-95`}
          >
            Book Now <ArrowRight size={18} />
          </a>
        </div>

        {/* Instant Lead Capture Form */}
        <div
          id="book"
          className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-slate-100"
        >
          <h3 className="text-xl font-bold mb-1">
            Get Instant Callback & Fee Details
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            Direct WhatsApp confirmation — no waiting.
          </p>
          <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                required
                placeholder="Enter 10-digit number"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Select Course / Service
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-2.5 border rounded-lg bg-white"
              >
                {CLIENT_DATA.services.map((s, idx) => (
                  <option key={idx} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className={`w-full ${CLIENT_DATA.themeColor} text-white py-3 rounded-lg font-bold text-base hover:opacity-90 transition`}
            >
              Send on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* Services / Courses Grid */}
      <section className="bg-white py-14 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Our Programs & Services
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {CLIENT_DATA.services.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-slate-200 hover:shadow-md transition bg-slate-50"
              >
                <Award className={`${CLIENT_DATA.textAccent} mb-3`} size={28} />
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-slate-600 text-sm mb-4">{item.desc}</p>
                <div className="font-bold text-slate-900">{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Aptitude Challenge (Only shows when showQuiz = true) */}
      {CLIENT_DATA.showQuiz && (
        <section className="max-w-3xl mx-auto px-4 py-12">
          <div className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl text-center">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
              Quick Brain Teaser
            </span>
            <h4 className="text-xl md:text-2xl font-bold mt-2 mb-3">
              If 3 workers complete a task in 8 days, how many days will 1
              worker take?
            </h4>
            <div className="flex justify-center gap-3 max-w-xs mx-auto mt-4">
              <input
                type="number"
                placeholder="Answer"
                value={quizAnswer}
                onChange={(e) => setQuizAnswer(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-slate-900 font-bold text-center"
              />
              <button
                onClick={checkQuiz}
                className="bg-amber-500 text-slate-950 font-bold px-5 py-2 rounded-lg"
              >
                Check
              </button>
            </div>
            {quizResult === 'correct' && (
              <p className="text-emerald-400 font-semibold mt-3 flex items-center justify-center gap-1">
                <CheckCircle size={18} /> Correct! You qualify for a Free
                Scholarship Demo Test.
              </p>
            )}
            {quizResult === 'wrong' && (
              <p className="text-rose-400 font-semibold mt-3">
                Not quite! Join our free demo class to learn fast shortcuts.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p className="text-white font-semibold mb-1">
          {CLIENT_DATA.businessName}
        </p>
        <p>{CLIENT_DATA.address}</p>
        <p className="mt-4 text-xs">© 2026 All Rights Reserved.</p>
      </footer>
    </div>
  );
}
