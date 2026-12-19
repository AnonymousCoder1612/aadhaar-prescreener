import { UI_TEXT } from "./i18n";
import React, { useState } from "react";
import {
  ShieldCheck,
  FileText,
  Upload,
  CheckCircle2,
  XCircle,
  Globe,
  Search,
  Lock,
  Sparkles,
  Fingerprint,
  FolderLock,
  CreditCard,
  BookOpen,
  Vote,
  Zap,
  Droplets,
  Flame,
  Smartphone,
  Wifi,
  Tv,
  Car,
  Home,
  GraduationCap,
  Building2,
  HeartPulse,
  Briefcase,
  Landmark,
  Users,
  Stethoscope,
  Syringe,
  ClipboardList,
  Sprout,
  Tractor,
  Scale,
  Train,
  Receipt,
  Handshake,
  QrCode,
  Store,
  Baby,
  Gavel,
  Mail,
  Clock,
  IndianRupee,
  ChevronRight,
  Check,
  ArrowLeft,
  ArrowUpRight,
  ScanLine,
  FileCheck2,
  ShieldAlert,
  RotateCcw,
} from "lucide-react";
import {
  TRANSLATIONS,
  SCHEME_COUNTS,
  SERVICE_CATEGORIES,
  AADHAAR_MAIN_OPTIONS,
} from "./data";
import SchemesView from "./SchemesView";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const SERVICE_ICONS = {
  aadhaar: { icon: Fingerprint, bg: "bg-indigo-100 text-indigo-700" },
  digilocker: { icon: FolderLock, bg: "bg-sky-100 text-sky-700" },
  pan: { icon: CreditCard, bg: "bg-blue-100 text-blue-700" },
  passport: { icon: BookOpen, bg: "bg-slate-200 text-slate-800" },
  voter: { icon: Vote, bg: "bg-amber-100 text-amber-700" },
  u1: { icon: Zap, bg: "bg-yellow-100 text-yellow-700" },
  u2: { icon: Droplets, bg: "bg-sky-100 text-sky-700" },
  u3: { icon: Flame, bg: "bg-orange-100 text-orange-700" },
  u4: { icon: Flame, bg: "bg-red-100 text-red-700" },
  u5: { icon: Smartphone, bg: "bg-indigo-100 text-indigo-700" },
  u6: { icon: Smartphone, bg: "bg-slate-200 text-slate-700" },
  u7: { icon: Wifi, bg: "bg-cyan-100 text-cyan-700" },
  u8: { icon: Tv, bg: "bg-violet-100 text-violet-700" },
  u9: { icon: Car, bg: "bg-emerald-100 text-emerald-700" },
  u10: { icon: Landmark, bg: "bg-amber-100 text-amber-700" },
  u11: { icon: Tv, bg: "bg-blue-100 text-blue-700" },
  u12: { icon: GraduationCap, bg: "bg-indigo-100 text-indigo-700" },
  u13: { icon: Building2, bg: "bg-slate-200 text-slate-700" },
  u14: { icon: ShieldCheck, bg: "bg-teal-100 text-teal-700" },
  u15: { icon: Landmark, bg: "bg-blue-100 text-blue-800" },
  u16: { icon: CreditCard, bg: "bg-sky-100 text-sky-800" },
  u17: { icon: HeartPulse, bg: "bg-rose-100 text-rose-700" },
  epfo: { icon: Briefcase, bg: "bg-blue-100 text-blue-700" },
  nps: { icon: Landmark, bg: "bg-rose-100 text-rose-700" },
  jeevan: { icon: Fingerprint, bg: "bg-emerald-100 text-emerald-700" },
  nsap: { icon: Users, bg: "bg-amber-100 text-amber-700" },
  esic: { icon: ShieldCheck, bg: "bg-indigo-100 text-indigo-700" },
  asha: { icon: HeartPulse, bg: "bg-rose-100 text-rose-700" },
  abdm: { icon: HeartPulse, bg: "bg-emerald-100 text-emerald-700" },
  esanjeevani: { icon: Stethoscope, bg: "bg-teal-100 text-teal-700" },
  cowin: { icon: Syringe, bg: "bg-sky-100 text-sky-700" },
  ors: { icon: ClipboardList, bg: "bg-indigo-100 text-indigo-700" },
  abc: { icon: GraduationCap, bg: "bg-slate-200 text-slate-800" },
  nsp: { icon: GraduationCap, bg: "bg-amber-100 text-amber-700" },
  swayam: { icon: BookOpen, bg: "bg-rose-100 text-rose-700" },
  skill: { icon: Sparkles, bg: "bg-blue-100 text-blue-700" },
  diksha: { icon: BookOpen, bg: "bg-orange-100 text-orange-700" },
  pmkisan: { icon: Sprout, bg: "bg-emerald-100 text-emerald-700" },
  kisan: { icon: Tractor, bg: "bg-green-100 text-green-700" },
  enam: { icon: Scale, bg: "bg-lime-100 text-lime-700" },
  soil: { icon: Sprout, bg: "bg-amber-100 text-amber-700" },
  fasal: { icon: ShieldCheck, bg: "bg-emerald-100 text-emerald-700" },
  parivahan: { icon: Car, bg: "bg-slate-200 text-slate-700" },
  vahan: { icon: Car, bg: "bg-blue-100 text-blue-700" },
  sarathi: { icon: CreditCard, bg: "bg-indigo-100 text-indigo-700" },
  irctc: { icon: Train, bg: "bg-orange-100 text-orange-700" },
  echallan: { icon: Receipt, bg: "bg-amber-100 text-amber-700" },
  gst: { icon: Receipt, bg: "bg-blue-100 text-blue-700" },
  itr: { icon: Landmark, bg: "bg-slate-200 text-slate-700" },
  jansamarth: { icon: Handshake, bg: "bg-emerald-100 text-emerald-700" },
  bhim: { icon: QrCode, bg: "bg-indigo-100 text-indigo-700" },
  mudra: { icon: Store, bg: "bg-rose-100 text-rose-700" },
  aajeevika: { icon: Users, bg: "bg-amber-100 text-amber-700" },
  ncs: { icon: Briefcase, bg: "bg-blue-100 text-blue-700" },
  eshram: { icon: CreditCard, bg: "bg-teal-100 text-teal-700" },
  mgnrega: { icon: Home, bg: "bg-emerald-100 text-emerald-700" },
  apprentice: { icon: GraduationCap, bg: "bg-indigo-100 text-indigo-700" },
  poshan: { icon: Baby, bg: "bg-pink-100 text-pink-700" },
  pmay: { icon: Home, bg: "bg-orange-100 text-orange-700" },
  cpgrams: { icon: Gavel, bg: "bg-slate-200 text-slate-700" },
  postinfo: { icon: Mail, bg: "bg-red-100 text-red-700" },
};

const UPDATE_OPTIONS_ENHANCED = [
  {
    id: "address",
    label: "Update Address",
    desc: "AI pre-screening against 10th certificate & 8 UIDAI rules before official submission.",
    active: true,
    tag: "Live AI Pre-Screener",
    tagStyle: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  { id: "biometrics", label: "Update Biometrics", desc: "Fingerprint, iris, and photograph update.", active: false, tag: "At an Aadhaar centre", tagStyle: "bg-slate-100 text-slate-600 border-slate-200" },
  { id: "dob", label: "Update DOB", desc: "Requires valid Proof of Date of Birth.", active: false, tag: "Document check", tagStyle: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "documents", label: "Update Documents", desc: "Keep PoI and PoA records current.", active: false, tag: "Document check", tagStyle: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "email", label: "Update Email", desc: "Link or verify email address via OTP.", active: false, tag: "Step-by-step guide", tagStyle: "bg-sky-50 text-sky-700 border-sky-200" },
  { id: "mobile", label: "Update Mobile Number", desc: "Requires biometric authentication in person.", active: false, tag: "At an Aadhaar centre", tagStyle: "bg-slate-100 text-slate-600 border-slate-200" },
  { id: "name", label: "Update Name", desc: "Requires matching Proof of Identity.", active: false, tag: "Document check", tagStyle: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "death", label: "Report Death for Deactivation", desc: "Request deactivation using death certificate.", active: false, tag: "Step-by-step guide", tagStyle: "bg-sky-50 text-sky-700 border-sky-200" },
];

function ScoreRing({ score, passed }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative w-24 h-24 shrink-0">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r={radius} stroke="#e2e8f0" strokeWidth="8" fill="none" />
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke={passed ? "#059669" : "#e11d48"}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          fill="none"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-xl font-extrabold leading-none ${passed ? "text-emerald-700" : "text-rose-700"}`}>
          {score}
        </span>
        <span className="text-[10px] font-medium text-slate-500 mt-0.5">/ 100</span>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [lang, setLang] = useState("en");
  const [searchQuery, setSearchQuery] = useState("");

  // 4-step wizard state
  const [step, setStep] = useState(1);
  const [tenthFile, setTenthFile] = useState(null);
  const [tenthPreview, setTenthPreview] = useState(null);
  const [tenthName, setTenthName] = useState("");
  const [formFile, setFormFile] = useState(null);
  const [formPreview, setFormPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const t = UI_TEXT[lang];


  const resetWizard = () => {
    setStep(1);
    setTenthFile(null);
    setTenthPreview(null);
    setTenthName("");
    setFormFile(null);
    setFormPreview(null);
    setResult(null);
    setError(null);
  };

  const handleVerifyTenth = async () => {
    if (!tenthFile) return;
    setLoading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", tenthFile);
      const res = await fetch(`${API_BASE}/verify-10th`, { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || `Server error (${res.status})`);
      setTenthName(data.student_full_name);
      setStep(3);
    } catch (err) {
      setError(err.message || "Could not verify 10th certificate.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyApplication = async () => {
    if (!formFile || !tenthName) return;
    setLoading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("tenth_name", tenthName);
      fd.append("file", formFile);
      const res = await fetch(`${API_BASE}/verify-application`, { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || `Server error (${res.status})`);
      setResult(data);
      setStep(4);
    } catch (err) {
      setError(err.message || "Could not verify application form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6fb] text-slate-900">
      {/* Modern Glass Header */}
      <header className="bg-indigo-950/95 backdrop-blur-md text-white border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
  onClick={() => setView("home")}
  className="flex items-center gap-3 text-left group"
>
  {/* Crisp Tricolour + Ashoka Chakra SVG Crest */}
  <div className="relative w-10 h-10 rounded-xl bg-white/10 border border-white/15 p-1.5 flex items-center justify-center shadow-inner group-hover:bg-white/15 transition">
    <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
      {/* Saffron top arc */}
      <path d="M5 10.5C8.2 5.6 12.8 3 18 3s9.8 2.6 13 7.5" fill="none" stroke="#FF9933" strokeWidth="3.2" strokeLinecap="round" />
      {/* Green bottom arc */}
      <path d="M5 25.5C8.2 30.4 12.8 33 18 33s9.8-2.6 13-7.5" fill="none" stroke="#138808" strokeWidth="3.2" strokeLinecap="round" />
      {/* Inner Ashoka-style wheel */}
      <circle cx="18" cy="18" r="6.8" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.95" />
      <circle cx="18" cy="18" r="1.6" fill="#FFFFFF" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="18"
          y1="11.2"
          x2="18"
          y2="16.4"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeLinecap="round"
          transform={`rotate(${deg} 18 18)`}
        />
      ))}
    </svg>
  </div>

  <div className="h-7 w-px bg-white/15 hidden sm:block" />

  <div className="leading-none">
    <div className="flex items-center gap-1.5">
      <span className="font-extrabold text-[15px] tracking-tight text-white">
        National Citizen Portal
      </span>
      <span className="hidden sm:inline-block text-[9px] font-bold uppercase tracking-widest text-amber-300 bg-amber-400/10 border border-amber-300/25 px-1.5 py-0.5 rounded">
        IN
      </span>
    </div>
    <div className="text-[11px] font-medium text-indigo-200/80 tracking-wide mt-1">
      AI Document Pre-Screening Hub
    </div>
  </div>
</button>


          <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-xl text-sm">
            {[
              { id: "home", label: t.navHome, active: view === "home" },
              { id: "schemes", label: t.navSchemes, active: view === "schemes" },
              {
                id: "services",
                label: t.navServices,
                active: ["services", "myaadhaar", "update_services", "address"].includes(view),
              },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`px-4 py-1.5 rounded-lg font-medium transition ${
                  item.active
                    ? "bg-white text-indigo-950 shadow-sm"
                    : "text-indigo-100 hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AI Engine Ready
            </span>
            <div className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-2.5 py-1.5 rounded-lg border border-white/15 transition">
              <Globe className="w-3.5 h-3.5 text-amber-300" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent text-xs font-medium outline-none cursor-pointer"
              >
                <option value="en" className="text-slate-900">English</option>
                <option value="hi" className="text-slate-900">हिन्दी</option>
                <option value="te" className="text-slate-900">తెలుగు</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* VIEW 1: LANDING PAGE */}
        {view === "home" && (
          <div>
            {/* Clean India Gate Sunset Hero (No Grid Overlay) */}
            <section
              className="relative bg-cover bg-center bg-no-repeat text-white pt-20 pb-28 px-4 overflow-hidden"
              style={{ backgroundImage: "url('/hero-bg.jpg')" }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/70 via-indigo-950/45 to-slate-950/80" />

              <div className="relative z-10 max-w-4xl mx-auto text-center">
                <span className="animate-reveal inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase bg-white/10 backdrop-blur-md border border-white/20 text-amber-200 px-3.5 py-1 rounded-full mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Verify Before You Submit • Zero Rejected Applications
                </span>
                <h1 className="animate-reveal delay-1 text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] drop-shadow-lg">
                  {t.heroTitle}
                </h1>
                <p className="animate-reveal delay-1 mt-4 text-indigo-100/90 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed">
                  {t.heroSubtitle}
                </p>

                <div className="animate-reveal delay-2 mt-9 max-w-xl mx-auto flex bg-white rounded-2xl overflow-hidden shadow-2xl p-1.5 ring-4 ring-white/15">
                  <div className="flex items-center pl-3.5 text-slate-400">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Aadhaar update, schemes, services..."
                    className="flex-1 px-3 py-2.5 text-sm text-slate-800 outline-none"
                  />
                  <button
                    onClick={() =>
                      setView(searchQuery.toLowerCase().includes("scheme") ? "schemes" : "services")
                    }
                    className="bg-indigo-700 hover:bg-indigo-800 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition"
                  >
                    Explore
                  </button>
                </div>
              </div>
            </section>

            {/* Primary Entry Cards with Custom Artwork Backgrounds */}
            <section className="max-w-5xl mx-auto px-4 -mt-14 relative z-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Government Schemes Card */}
                <button
                  onClick={() => setView("schemes")}
                  className="animate-reveal delay-2 civic-card group relative overflow-hidden bg-white rounded-2xl p-7 shadow-xl shadow-slate-900/5 border border-slate-200/80 hover:border-emerald-500 text-left min-h-[210px] flex flex-col justify-between"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-right bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={{ backgroundImage: "url('/schemes-bg.png')" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10" />

                  <div className="relative z-10 max-w-[68%]">
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-50/90 text-emerald-700 flex items-center justify-center border border-emerald-100 shadow-xs">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold bg-emerald-50/95 text-emerald-800 border border-emerald-200/70 px-2.5 py-1 rounded-full">
                        {SCHEME_COUNTS.total.toLocaleString()} Schemes
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-800 transition">
                      {t.govSchemes}
                    </h3>
                    <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                      Browse <strong>{SCHEME_COUNTS.stateUt.toLocaleString()}</strong> State/UT and <strong>{SCHEME_COUNTS.central}</strong> Central schemes with eligibility & FAQs.
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                    Browse Schemes <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </div>
                </button>

                {/* Online Services Card */}
                <button
                  onClick={() => setView("services")}
                  className="animate-reveal delay-3 civic-card group relative overflow-hidden bg-white rounded-2xl p-7 shadow-xl shadow-slate-900/5 border border-slate-200/80 hover:border-indigo-500 text-left min-h-[210px] flex flex-col justify-between"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-right bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={{ backgroundImage: "url('/services-bg.png')" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10" />

                  <div className="relative z-10 max-w-[68%]">
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-indigo-50/90 text-indigo-700 flex items-center justify-center border border-indigo-100 shadow-xs">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold bg-indigo-50/95 text-indigo-700 border border-indigo-200/70 px-2.5 py-1 rounded-full">
                        Live AI Verification
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-800 transition">
                      {t.onlineServices}
                    </h3>
                    <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                      Explore <strong>15</strong> service categories and launch the <strong>Aadhaar Address Update</strong> AI Pre-Screener.
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700">
                    Open Services <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </div>
                </button>
              </div>
            </section>

            {/* How Pre-Screening Works Strip */}
            <section className="max-w-5xl mx-auto px-4 py-16">
              <div className="text-center mb-10 animate-reveal">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  How In-Portal Pre-Screening Works
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  We audit your documents here first — you are only forwarded to the official portal once verified.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    icon: FileCheck2,
                    color: "bg-indigo-100 text-indigo-700",
                    title: "1. Master Name Anchor",
                    desc: "Upload your 10th class certificate so AI extracts the exact printed name, spacing, and word order.",
                  },
                  {
                    icon: ScanLine,
                    color: "bg-amber-100 text-amber-700",
                    title: "2. 9-Point UIDAI Audit",
                    desc: "Your application form is checked for block letters, damage, watermarks, cross-sign alignment, stamps, checkboxes, and validity.",
                  },
                  {
                    icon: ShieldCheck,
                    color: "bg-emerald-100 text-emerald-700",
                    title: "3. Gated Official Handoff",
                    desc: "Failed forms stay here with exact rejection remarks. Only verified, compliant forms unlock the official myAadhaar link.",
                  },
                ].map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.title} className={`animate-reveal delay-${i + 1} bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${card.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-sm text-slate-900">{card.title}</h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: GOVERNMENT SCHEMES */}
        {view === "schemes" && <SchemesView onBackHome={() => setView("home")} />}

        {/* VIEW 3: ALL 15 SERVICE CATEGORIES */}
        {view === "services" && (
          <section className="max-w-7xl mx-auto px-4 py-10 animate-reveal">
            <button onClick={() => setView("home")} className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 mb-3">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </button>
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {t.onlineServices}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Select <strong>Aadhaar (myAadhaar)</strong> under Identity & Aadhaar to start AI pre-screening.
              </p>
            </div>

            <div className="space-y-6">
              {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.id} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                    <h2 className="font-bold text-base text-slate-900">{cat.name}</h2>
                    <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
                      {cat.services.length} services
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {cat.services.map((svc) => {
                      const entry = SERVICE_ICONS[svc.id] || {
                        icon: ShieldCheck,
                        bg: "bg-slate-100 text-slate-600",
                      };
                      const IconComp = entry.icon;
                      return (
                        <div
                          key={svc.id}
                          onClick={() => svc.active && setView("myaadhaar")}
                          className={`rounded-xl p-3.5 border flex items-center gap-3 ${
                            svc.active
                              ? "civic-card bg-indigo-50/70 border-indigo-500 ring-2 ring-indigo-500/15 shadow-sm cursor-pointer hover:shadow-md"
                              : "bg-slate-50/60 border-slate-200/80 opacity-85 cursor-not-allowed"
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${entry.bg}`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <h3 className="font-semibold text-xs text-slate-900 truncate">{svc.name}</h3>
                              {svc.active && (
                                <span className="text-[9px] font-bold bg-emerald-600 text-white px-1.5 py-0.5 rounded-full shrink-0">
                                  LIVE
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">{svc.dept}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* VIEW 4: myAadhaar HUB */}
        {view === "myaadhaar" && (
          <section className="max-w-5xl mx-auto px-4 py-10 animate-reveal">
            <button onClick={() => setView("services")} className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 mb-4">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
            </button>
            <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 mb-8 flex items-center justify-between shadow-lg">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  Mera Aadhaar, Meri Pehchaan
                </span>
                <h1 className="text-3xl font-extrabold mt-1">{t.myAadhaarTitle}</h1>
                <p className="text-sm text-indigo-200 mt-1.5">
                  Pre-screen documents locally before submitting on the official UIDAI portal.
                </p>
              </div>
              <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/10 border border-white/15 items-center justify-center">
                <Fingerprint className="w-8 h-8 text-amber-300" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {AADHAAR_MAIN_OPTIONS.map((opt) =>
                opt.active ? (
                  <button
                    key={opt.id}
                    onClick={() => setView("update_services")}
                    className="civic-card group bg-white rounded-2xl p-6 border-2 border-indigo-600 shadow-md text-left hover:shadow-xl"
                  >
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">{opt.label}</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Includes Address Update AI Pre-Screener and 7 other update options.
                    </p>
                    <span className="inline-flex items-center gap-1 mt-4 text-xs font-bold text-indigo-700">
                      Open Update Services <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                    </span>
                  </button>
                ) : (
                  <div key={opt.id} className="bg-white/70 rounded-2xl p-6 border border-slate-200/80 opacity-70">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
                      <Lock className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-slate-700">{opt.label}</h3>
                    <span className="inline-block mt-4 text-[11px] bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full">
                      Display only
                    </span>
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* VIEW 5: UPDATE SERVICES */}
        {view === "update_services" && (
          <section className="max-w-5xl mx-auto px-4 py-10 animate-reveal">
            <button onClick={() => setView("myaadhaar")} className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 mb-3">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to myAadhaar
            </button>
            <h1 className="text-3xl font-extrabold text-slate-900">{t.updateServices}</h1>
            <p className="text-sm text-slate-500 mt-1 mb-7">
              Select <strong>Update Address</strong> to run the 4-step document verification workflow.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {UPDATE_OPTIONS_ENHANCED.map((opt) =>
                opt.active ? (
                  <button
                    key={opt.id}
                    onClick={() => {
                      resetWizard();
                      setView("address");
                    }}
                    className="civic-card group bg-white rounded-2xl p-5 border-2 border-indigo-600 shadow-md text-left hover:shadow-xl flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-wide border px-2.5 py-0.5 rounded-full ${opt.tagStyle}`}>
                        {opt.tag}
                      </span>
                      <h3 className="font-bold text-lg text-slate-900 mt-2">{opt.label}</h3>
                      <p className="text-xs text-slate-600 mt-1">{opt.desc}</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 group-hover:bg-indigo-700 group-hover:text-white transition">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </button>
                ) : (
                  <div key={opt.id} className="bg-white/75 rounded-2xl p-5 border border-slate-200/80 flex items-start justify-between gap-4 opacity-80">
                    <div>
                      <span className={`inline-block text-[10px] font-semibold border px-2 py-0.5 rounded-full ${opt.tagStyle}`}>
                        {opt.tag}
                      </span>
                      <h3 className="font-semibold text-sm text-slate-800 mt-2">{opt.label}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* VIEW 6: UPDATE ADDRESS — 4-STEP AI PRE-SCREENER */}
        {view === "address" && (
          <section className="max-w-6xl mx-auto px-4 py-10 animate-reveal">
            <button onClick={() => setView("update_services")} className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 mb-3">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Update Services
            </button>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">{t.updateAddress}</h1>
                <p className="text-sm text-slate-500 mt-1">
                  In-portal AI audit — official link unlocks only after a verified PASS.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-3 py-1.5 rounded-full font-medium text-slate-700 shadow-xs">
                  <IndianRupee className="w-3.5 h-3.5 text-emerald-700" /> ₹75 fee*
                </span>
                <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-3 py-1.5 rounded-full font-medium text-slate-700 shadow-xs">
                  <Clock className="w-3.5 h-3.5 text-indigo-700" /> Up to 30 days
                </span>
                <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full font-semibold text-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5" /> No digits stored
                </span>
              </div>
            </div>

            {/* Animated Pipeline Stepper */}
            <div className="relative bg-white border border-slate-200/80 rounded-2xl p-4 mb-6 shadow-xs overflow-hidden">
              <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-500 ease-out"
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { n: 1, label: "Documents Required" },
                  { n: 2, label: "10th Certificate" },
                  { n: 3, label: "Application Form" },
                  { n: 4, label: "Score & Remarks" },
                ].map((item) => {
                  const done = step > item.n;
                  const active = step === item.n;
                  return (
                    <div
                      key={item.n}
                      className={`flex items-center gap-2.5 p-2 rounded-xl transition ${
                        active ? "bg-indigo-50 ring-1 ring-indigo-200" : ""
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          done
                            ? "bg-emerald-600 text-white"
                            : active
                            ? "bg-indigo-700 text-white shadow-sm"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {done ? <Check className="w-4 h-4" /> : item.n}
                      </div>
                      <span
                        className={`text-xs font-semibold truncate ${
                          active ? "text-indigo-950" : done ? "text-emerald-800" : "text-slate-500"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm">
                  {/* STEP 1: Documents Required */}
                  {step === 1 && (
                    <div className="space-y-5 animate-reveal">
                      <div>
                        <h2 className="font-bold text-xl text-slate-900">Documents Required</h2>
                        <p className="text-sm text-slate-600 mt-1">
                          Keep both documents ready. Your full name must match <strong>exactly (including spaces and word order)</strong> on both documents.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50/70">
                          <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-3">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <div className="font-bold text-sm text-slate-900">1. 10th Class Certificate</div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Used as the master reference to extract your exact printed full name.
                          </p>
                        </div>
                        <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50/70">
                          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                            <FileCheck2 className="w-5 h-5" />
                          </div>
                          <div className="font-bold text-sm text-slate-900">2. Application Form</div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            UIDAI Certificate for Aadhaar Enrolment/Update, audited across all 8 compliance rules.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 bg-indigo-700 hover:bg-indigo-800 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-sm transition"
                      >
                        Start with 10th Certificate <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* STEP 2: Upload 10th Class Certificate */}
                  {step === 2 && (
                    <div className="space-y-5 animate-reveal">
                      <div>
                        <h2 className="font-bold text-xl text-slate-900">1. Submit 10th Class Certificate</h2>
                        <p className="text-sm text-slate-600 mt-1">
                          Upload a clear image so the AI engine can extract your exact printed name.
                        </p>
                      </div>
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-300 bg-indigo-50/40 rounded-2xl p-9 cursor-pointer hover:bg-indigo-50 transition">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-3">
                          <Upload className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-semibold text-indigo-900">
                          {tenthFile ? tenthFile.name : "Click to upload 10th Certificate"}
                        </span>
                        <span className="text-xs text-slate-500 mt-1">JPEG, PNG, or WebP</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            setTenthFile(f);
                            setTenthPreview(URL.createObjectURL(f));
                            setError(null);
                          }}
                          className="hidden"
                        />
                      </label>
                      {tenthPreview && (
                        <div className="relative inline-block overflow-hidden rounded-xl border border-slate-200 shadow-xs">
                          <img src={tenthPreview} alt="10th Certificate Preview" className="w-52 block" />
                          {loading && (
                            <>
                              <div className="absolute inset-0 bg-indigo-950/20 backdrop-blur-[0.5px]" />
                              <div className="scan-line" />
                              <span className="absolute bottom-2 left-2 right-2 text-center text-[10px] font-bold uppercase tracking-wider bg-indigo-950/85 text-emerald-300 py-1 rounded-md">
                                Extracting exact name...
                              </span>
                            </>
                          )}
                        </div>
                      )}
                      {error && (
                        <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3 font-medium">
                          {error}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-3 pt-1">
                        <button onClick={() => setStep(1)} className="border border-slate-300 hover:bg-slate-50 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700">
                          ← Back
                        </button>
                        <button
                          onClick={handleVerifyTenth}
                          disabled={!tenthFile || loading}
                          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition"
                        >
                          {loading ? "Reading Name..." : "Extract Name & Continue →"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Upload Application Form */}
                  {step === 3 && (
                    <div className="space-y-5 animate-reveal">
                      <div>
                        <h2 className="font-bold text-xl text-slate-900">2. Submit Application Form</h2>
                        <p className="text-sm text-slate-600 mt-1">
                          Upload your completed UIDAI Certificate for full 9-point AI compliance screening.
                        </p>
                      </div>
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-emerald-800">Master name from 10th Certificate:</span>
                        <span className="text-sm font-bold text-emerald-950 font-mono bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                          {tenthName}
                        </span>
                      </div>
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-300 bg-indigo-50/40 rounded-2xl p-9 cursor-pointer hover:bg-indigo-50 transition">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-3">
                          <Upload className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-semibold text-indigo-900">
                          {formFile ? formFile.name : "Click to upload Application Form"}
                        </span>
                        <span className="text-xs text-slate-500 mt-1">JPEG, PNG, or WebP</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            setFormFile(f);
                            setFormPreview(URL.createObjectURL(f));
                            setError(null);
                          }}
                          className="hidden"
                        />
                      </label>
                      {formPreview && (
                        <div className="relative inline-block overflow-hidden rounded-xl border border-slate-200 shadow-xs">
                          <img src={formPreview} alt="Application Form Preview" className="w-44 h-52 object-cover block" />
                          {loading && (
                            <>
                              <div className="absolute inset-0 bg-indigo-950/20 backdrop-blur-[0.5px]" />
                              <div className="scan-line" />
                              <span className="absolute bottom-2 left-2 right-2 text-center text-[10px] font-bold uppercase tracking-wider bg-indigo-950/85 text-emerald-300 py-1 rounded-md">
                                Running 9-point audit...
                              </span>
                            </>
                          )}
                        </div>
                      )}
                      {error && (
                        <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3 font-medium">
                          {error}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-3 pt-1">
                        <button onClick={() => setStep(2)} className="border border-slate-300 hover:bg-slate-50 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700">
                          ← Back
                        </button>
                        <button
                          onClick={handleVerifyApplication}
                          disabled={!formFile || loading}
                          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition"
                        >
                          {loading ? "Running AI Audit..." : "Verify Application →"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: Score Ring, Action Banner, Rule Cards & GATED Official Link */}
                  {step === 4 && result && (
                    <div className="space-y-6 animate-reveal">
                      <div
                        className={`rounded-2xl p-5 border flex flex-col sm:flex-row items-center gap-5 ${
                          result.status === "PASS"
                            ? "bg-emerald-50 border-emerald-200"
                            : "bg-rose-50 border-rose-200"
                        }`}
                      >
                        <ScoreRing score={result.score} passed={result.status === "PASS"} />
                        <div className="text-center sm:text-left flex-1">
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-white border border-slate-200 mb-2">
                            {result.status === "PASS" ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-800">Verified • Ready to Submit</span>
                              </>
                            ) : (
                              <>
                                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                                <span className="text-rose-800">Blocked • Fix Issues First</span>
                              </>
                            )}
                          </div>
                          <h2 className="text-xl font-extrabold text-slate-900">
                            {result.status === "PASS"
                              ? "Application Passed All Checks"
                              : `Rejected (${result.issues?.length || 0} issue${result.issues?.length === 1 ? "" : "s"} found)`}
                          </h2>
                          <p className="text-xs text-slate-600 mt-1">
                            {result.status === "PASS"
                              ? "Your documents meet UIDAI pre-screening standards. You can now proceed to the official portal."
                              : "External redirect is locked until all red items below are resolved and re-verified."}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {result.checks?.map((c, idx) => (
                          <div
                            key={idx}
                            className={`p-3.5 rounded-xl border text-sm flex items-start gap-2.5 ${
                              c.passed
                                ? "bg-white border-emerald-200/80 text-emerald-950"
                                : "bg-white border-rose-200 text-rose-950 shadow-xs"
                            }`}
                          >
                            {c.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
                            )}
                            <div>
                              <div className="font-semibold text-xs text-slate-900">{c.rule}</div>
                              <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">{c.remark}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
                        {result.status === "PASS" && result.official_url && (
                          <a
                            href={result.official_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-sm transition"
                          >
                            Proceed to Official myAadhaar Portal <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                        <button
                          onClick={resetWizard}
                          className="inline-flex items-center gap-2 bg-indigo-700 hover:bg-indigo-800 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
                        >
                          <RotateCcw className="w-4 h-4" /> Verify Another Application
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Rules Sidebar */}
              <aside className="lg:col-span-4 space-y-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                    <ShieldCheck className="w-4 h-4 text-indigo-700" />
                    9-Point AI Compliance Audit
                  </div>
                  <ul className="space-y-2 text-xs text-slate-600">
                    {[
                      "Exact name match (spaces & word order)",
                      "All details filled in BLOCK letters",
                      "Zero scribbles, folds, burns, or watermarks",
                      "Applicant (1×) & Certifier (2×) centered signs",
                      "Cross-sign starts center below neck → paper",
                      "Double stamp (below sign + certifier box)",
                      "Top checklist & certifier cadre boxes ticked",
                      "Issued within last 3 months (90 days)",
                      "Passport photo has a light background",
                    ].map((rule, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-50 text-indigo-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-900 text-slate-200 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                    <Lock className="w-3.5 h-3.5" /> Redirect Protection
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    To prevent wasted submissions, the official UIDAI link stays locked until your documents pass all checks on this portal.
                  </p>
                </div>
              </aside>
            </div>
          </section>
        )}
      </main>

      <footer className="bg-slate-950 text-slate-400 text-xs py-6 px-4 text-center mt-auto border-t border-slate-800">
        National Citizen Portal Prototype • Hybrid AI Verification (FastAPI + Gemini 3.5 Flash-Lite + Deterministic Rule Engine) • No Aadhaar numbers are stored or returned.
      </footer>
    </div>
  );
}
