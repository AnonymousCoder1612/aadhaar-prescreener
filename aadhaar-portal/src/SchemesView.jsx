import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Share2,
  ArrowLeft,
} from "lucide-react";
import { SCHEMES, SCHEME_COUNTS } from "./data";

const SECTIONS = [
  { id: "details", label: "Details" },
  { id: "benefits", label: "Benefits" },
  { id: "eligibility", label: "Eligibility" },
  { id: "application", label: "Application Process" },
  { id: "documents", label: "Documents Required" },
  { id: "faqs", label: "Frequently Asked Questions" },
];

export default function SchemesView({ onBackHome }) {
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [selected, setSelected] = useState(null);
  const [activeSection, setActiveSection] = useState("details");
  const [openFaq, setOpenFaq] = useState(null);

  const regionsList = [
    "Andhra Pradesh",
    "Telangana",
    "Karnataka",
    "Tamil Nadu",
    "Kerala",
    "Puducherry",
    "Andaman & Nicobar Islands",
  ];

  const filtered = SCHEMES.filter((s) => {
    const matchTab = tab === "All" || s.level === tab;
    const matchCat = category === "All" || s.category === category;
    const matchReg = region === "All" || s.stateOrMinistry === region;
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.summary.toLowerCase().includes(search.toLowerCase()) ||
      s.stateOrMinistry.toLowerCase().includes(search.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchTab && matchCat && matchReg && matchSearch;
  });

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (selected) {
    return (
      <div className="bg-white min-h-screen">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <button
              onClick={() => {
                setSelected(null);
                setOpenFaq(null);
              }}
              className="flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Schemes
            </button>
            <span className="text-xs text-slate-500">myScheme • {selected.level} Scheme</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="hidden lg:block lg:col-span-2">
            <nav className="sticky top-24 space-y-1 border-r border-slate-200 pr-4">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`block w-full text-left text-sm py-2 px-3 rounded-lg transition ${
                    activeSection === sec.id
                      ? "bg-emerald-50 text-emerald-700 font-semibold border-l-4 border-emerald-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </nav>
          </aside>

          <article className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-sm text-slate-500">{selected.stateOrMinistry}</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                {selected.name}
              </h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full border border-emerald-600 text-emerald-700 bg-emerald-50/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => scrollToSection("eligibility")}
                className="mt-5 bg-[#1a8a3e] hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm"
              >
                Check Eligibility
              </button>
            </div>

            <section id="details" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-[#1a8a3e] inline-block">Details</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{selected.details}</p>
            </section>

            <section id="benefits" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-[#1a8a3e] inline-block">Benefits</h2>
              <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-700">
                {selected.benefits.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </section>

            <section id="eligibility" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-[#1a8a3e] inline-block">Eligibility</h2>
              <ol className="mt-3 list-decimal pl-5 space-y-2 text-sm text-slate-700">
                {selected.eligibility.map((e, i) => <li key={i}>{e}</li>)}
              </ol>
            </section>

            <section id="application" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-[#1a8a3e] inline-block">Application Process</h2>
              <div className="mt-3 mb-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-slate-700">
                  {selected.applicationMode}
                </span>
              </div>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                {selected.applicationSteps.map((step, i) => <p key={i}>{step}</p>)}
              </div>
            </section>

            <section id="documents" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-[#1a8a3e] inline-block">Documents Required</h2>
              <ol className="mt-3 list-decimal pl-5 space-y-2 text-sm text-slate-700">
                {selected.documents.map((doc, i) => <li key={i}>{doc}</li>)}
              </ol>
            </section>

            <section id="faqs" className="scroll-mt-24 pb-12">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-[#1a8a3e] inline-block">Frequently Asked Questions</h2>
              <div className="mt-4 divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {selected.faqs.map((faq, i) => (
                  <div key={i} className="bg-white">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full px-4 py-3.5 text-left flex items-center justify-between text-sm font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <span>{faq.q}</span>
                      {openFaq === i ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                    </button>
                    {openFaq === i && (
                      <div className="px-4 pb-4 text-sm text-slate-600 bg-slate-50/50">{faq.a}</div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside className="lg:col-span-3 space-y-5">
            <div className="sticky top-24 space-y-5">
              <div className="border border-slate-200 rounded-xl p-4 bg-white">
                <h3 className="font-semibold text-sm text-slate-900 pb-2 border-b border-slate-100">News and Updates</h3>
                <p className="text-xs text-slate-500 mt-3">No new news and updates available.</p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white">
                <h3 className="font-semibold text-sm text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-emerald-700" /> Share
                </h3>
                <div className="flex gap-2 mt-3 text-xs text-slate-600">
                  {["WA", "FB", "X", "IN"].map((s) => (
                    <span key={s} className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={onBackHome}
        className="text-xs text-emerald-700 font-medium hover:underline mb-4 inline-flex items-center gap-1"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Total Schemes</div>
          <div className="text-2xl font-bold text-slate-900">{SCHEME_COUNTS.total.toLocaleString()}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">State / UT Schemes</div>
          <div className="text-2xl font-bold text-emerald-700">{SCHEME_COUNTS.stateUt.toLocaleString()}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Central Schemes</div>
          <div className="text-2xl font-bold text-indigo-700">{SCHEME_COUNTS.central.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-4 h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h2 className="font-semibold text-sm text-slate-900">Filter By</h2>
            <button
              onClick={() => {
                setCategory("All");
                setTab("All");
                setRegion("All");
                setSearch("");
              }}
              className="text-xs text-emerald-700 flex items-center gap-1 hover:underline"
            >
              <RotateCcw className="w-3 h-3" /> Reset Filters
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">State / UT (South India + 2 UTs)</label>
              <select
                value={region}
                onChange={(e) => {
                  setRegion(e.target.value);
                  if (e.target.value !== "All") setTab("State");
                }}
                className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2 outline-none focus:border-emerald-600"
              >
                <option value="All">All States / UTs</option>
                {regionsList.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">Scheme Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2 outline-none focus:border-emerald-600"
              >
                <option value="All">All Categories</option>
                <option value="Social Welfare">Social Welfare</option>
                <option value="Education">Education</option>
                <option value="Agriculture & Rural">Agriculture & Rural</option>
                <option value="Health">Health</option>
                <option value="Skill & Employment">Skill & Employment</option>
              </select>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-5">
          <div className="flex bg-white border border-slate-300 rounded-xl overflow-hidden shadow-xs">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search schemes by name, state, or keyword...'
              className="flex-1 px-4 py-2.5 text-sm outline-none"
            />
            <button className="bg-[#1a8a3e] text-white px-5 flex items-center justify-center">
              <Search className="w-4 h-4" />
            </button>
          </div>

          <div className="border-b border-slate-200 flex gap-6 text-sm">
            {[
              { id: "All", label: `All Schemes (${SCHEME_COUNTS.total})` },
              { id: "State", label: `State/UT Schemes (${SCHEME_COUNTS.stateUt})` },
              { id: "Central", label: `Central Schemes (${SCHEME_COUNTS.central})` },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  if (item.id === "Central") setRegion("All");
                }}
                className={`pb-2.5 font-medium transition ${
                  tab === item.id
                    ? "text-[#1a8a3e] border-b-2 border-[#1a8a3e]"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="text-sm text-slate-600">
            Showing <strong className="text-slate-900">{filtered.length}</strong> sample schemes
          </p>

          <div className="space-y-4">
            {filtered.map((s) => (
              <div
                key={s.id}
                onClick={() => setSelected(s)}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:border-emerald-600 hover:shadow-sm cursor-pointer transition"
              >
                <h3 className="text-lg font-bold text-[#1a8a3e] hover:underline">{s.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{s.stateOrMinistry}</p>
                <p className="text-sm text-slate-700 mt-2 line-clamp-2">{s.summary}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {s.tags.map((tag) => (
                    <span key={tag} className="text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-600 text-emerald-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
