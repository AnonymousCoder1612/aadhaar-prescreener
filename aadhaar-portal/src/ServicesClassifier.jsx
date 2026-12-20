import { useMemo, useRef, useState } from "react";
import { SERVICE_CATEGORIES, getClassifiedServices } from "./servicesData.js";
const ICON_MAP = {
  "Aadhaar": "aadhaar.png",
  "DigiLocker": "digilocker.png",
  "PAN Card Services": "pancard.png",
  "Passport Seva": "passport.png",
  "Voter ID Services": "voterid.png",
  "Indian Railways (IRCTC)": "irctc.png",
  "Vahan RC Services": "vahan.png",
  "Sarathi Driving Licence": "sarathi.png",
  "Delhi Tourism": "delhi_tourism.png",
  "ABHA Health Account": "abha.png",
  "ORS Patient Portal": "ors_patient.png",
  "Ayushman Bharat": "ayushman_bharat.png",
  "Cyber Crime Portal": "cyber_crime.png",
  "Tele-Law": "tele_law.png",
  "eSakshya": "esakshya.png",
  "Academic Bank of Credits": "abc.png",
  "National Career Service": "ncs.png",
  "Skill India Digital": "skill_india.png",
  "e-District Services": "e_district.png",
  "Income Certificate": "income_cert.png",
  "Domicile Status": "domicile.png",
  "Mera Ration": "mera_ration.png",
  "FPS Locator": "fps_locator.png",
  "PM-KISAN": "pm_kisan.png",
  "e-NAM Agriculture": "enam.png",
  "Soil Health Card": "soil_health.png",
  "EPFO Provident Fund": "epfo.png",
  "Atal Pension Yojana": "atal_pension.png",
  "Jeevan Pramaan": "jeevan_pramaan.png",
  "CPGRAMS Grievance": "cpgrams.png",
  "NCH Helpline": "nch_helpline.png",
  "RTI Online": "rti_online.png",
  "India Post Tracking": "india_post.png",
  "Electricity Bill": "electricity_bill.png",
  "Water Bill": "water_bill.png",
  "LPG Cylinder Booking": "lpg_cylinder.png",
};


export default function ServicesClassifier({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState("Utility & Bill Payments");
  const [query, setQuery] = useState("");
  const railRef = useRef(null);

  const visibleServices = useMemo(
    () => getClassifiedServices(activeCategory, query),
    [activeCategory, query]
  );

  const scrollRail = (delta) => {
    railRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex items-center rounded-md border border-slate-200 bg-white shadow-sm">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Department Name"
          className="flex-1 px-4 py-3 text-sm outline-none"
        />
        <button
          type="button"
          onClick={() => setActiveCategory("All")}
          className="border-l border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          All
        </button>
      </div>

      <div className="mb-6 flex items-center gap-2">
        <button
          type="button"
          onClick={() => scrollRail(-280)}
          aria-label="Scroll categories left"
          className="h-8 w-8 shrink-0 rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        >
          ‹
        </button>

        <div ref={railRef} className="flex flex-1 gap-2 overflow-x-auto py-1">
          {SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-[#0b57a4] bg-[#0b57a4] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollRail(280)}
          aria-label="Scroll categories right"
          className="h-8 w-8 shrink-0 rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
        {visibleServices.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelectService?.(service)}
            className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
           {(() => {
  const file = ICON_MAP[service.name];
  if (!file) {
    return (
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-slate-50 text-xs font-bold text-[#0b57a4]">
        {service.name.slice(0, 2).toUpperCase()}
      </div>
    );
  }
  const src = new URL(`./assets/service_icons/${file}`, import.meta.url).href;
  return (
    <img
      src={src}
      alt={service.name}
      className="mb-3 h-14 w-14 rounded-lg object-contain bg-white p-1"
      onError={(e) => {
        e.currentTarget.style.display = "none";
        e.currentTarget.nextElementSibling?.classList.remove("hidden");
      }}
    />
  );
})()}

            <div className="mb-3 line-clamp-2 text-xs font-semibold text-slate-800">
              {service.name}
            </div>
            <span className="w-full truncate rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-[#0b57a4]">
              {service.category}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
