export const SERVICE_CATEGORIES = [
  "Travel",
  "Health & Wellness",
  "Police and Legal",
  "Mera Ration",
  "Transport",
  "Education, Skills & Employment",
  "Utility & Bill Payments",
  "e-District Services",
  "Women, Child & Senior Citizens",
  "Farmers",
  "BFSI",
  "Youth, Skills and Employment",
  "Social Security & Pensioners",
  "Public Grievance",
];

// All 17 Utility & Bill Payments services (Aadhaar is strictly scoped to this section)
export const UTILITY_SERVICES = [
  { id: "aadhaar", name: "Aadhaar", category: "Utility & Bill Payments", aadhaarOnly: true, route: "/services/aadhaar/update-address" },
  { id: "digipin", name: "DIGIPIN", category: "Utility & Bill Payments" },
  { id: "esampark", name: "eSampark Chandigarh", category: "Utility & Bill Payments" },
  { id: "hp-gas", name: "HP Gas", category: "Utility & Bill Payments" },
  { id: "indian-oil", name: "Indian Oil", category: "Utility & Bill Payments" },
  { id: "jk-hospitality", name: "Jammu & Kashmir Hospitality &...", category: "Utility & Bill Payments" },
  { id: "mopng", name: "Ministry of Petroleum and...", category: "Utility & Bill Payments" },
  { id: "mp-nagar-palika", name: "MP e-Nagar Palika", category: "Utility & Bill Payments" },
  { id: "mp-rcms", name: "MP RCMS", category: "Utility & Bill Payments" },
  { id: "municipal-admin", name: "Municipal Administration an...", category: "Utility & Bill Payments" },
  { id: "passport-seva", name: "Passport Seva", category: "Utility & Bill Payments" },
  { id: "phed", name: "PHED", category: "Utility & Bill Payments" },
  { id: "prasar-bharati", name: "Prasar Bharati (Doordarshan)", category: "Utility & Bill Payments" },
  { id: "shram-seva", name: "Shram Sewa", category: "Utility & Bill Payments" },
  { id: "ts-meeseva", name: "Telangana MeeSeva", category: "Utility & Bill Payments" },
  { id: "trai", name: "Telecom Regulatory Authority of India", category: "Utility & Bill Payments" },
  { id: "upcl", name: "Uttarakhand Power Corporation Limited", category: "Utility & Bill Payments" },
];

// Capped to 3 items per non-utility category
export const OTHER_SERVICES = [
  { id: "irctc", name: "IRCTC", category: "Travel" },
  { id: "delhi-tourism", name: "Delhi Tourism", category: "Travel" },
  { id: "rajasthan-tourism", name: "Rajasthan Tourism", category: "Travel" },

  { id: "abha", name: "ABHA", category: "Health & Wellness" },
  { id: "ors", name: "ORS Patient Portal", category: "Health & Wellness" },
  { id: "pm-jay", name: "Ayushman Bharat", category: "Health & Wellness" },

  { id: "cybercrime", name: "Cyber Crime Portal", category: "Police and Legal" },
  { id: "tele-law", name: "Tele-Law", category: "Police and Legal" },
  { id: "esakshi", name: "eSakshya", category: "Police and Legal" },

  { id: "mera-ration-card", name: "Mera Ration", category: "Mera Ration" },
  { id: "nfsa", name: "NFSA Ration Status", category: "Mera Ration" },
  { id: "fps-locator", name: "FPS Locator", category: "Mera Ration" },

  { id: "parivahan", name: "Parivahan Sewa", category: "Transport" },
  { id: "mparivahan", name: "mParivahan", category: "Transport" },
  { id: "fastag", name: "FASTag Info", category: "Transport" },

  { id: "abc", name: "Academic Bank of Credits", category: "Education, Skills & Employment" },
  { id: "ncs", name: "National Career Service", category: "Education, Skills & Employment" },
  { id: "skill-india", name: "Skill India Digital", category: "Education, Skills & Employment" },

  { id: "edist-1", name: "e-District Portal", category: "e-District Services" },
  { id: "edist-2", name: "Income Certificate", category: "e-District Services" },
  { id: "edist-3", name: "Domicile Status", category: "e-District Services" },

  { id: "wcs-1", name: "Sakhi One Stop", category: "Women, Child & Senior Citizens" },
  { id: "wcs-2", name: "POSHAN Tracker", category: "Women, Child & Senior Citizens" },
  { id: "wcs-3", name: "Senior Citizen Help", category: "Women, Child & Senior Citizens" },

  { id: "farm-1", name: "PM-KISAN", category: "Farmers" },
  { id: "farm-2", name: "e-NAM", category: "Farmers" },
  { id: "farm-3", name: "Soil Health Card", category: "Farmers" },

  { id: "bfsi-1", name: "CIBIL", category: "BFSI" },
  { id: "bfsi-2", name: "GSTN", category: "BFSI" },
  { id: "bfsi-3", name: "NPS", category: "BFSI" },

  { id: "youth-1", name: "MY Bharat", category: "Youth, Skills and Employment" },
  { id: "youth-2", name: "Apprenticeship", category: "Youth, Skills and Employment" },
  { id: "youth-3", name: "Startup India", category: "Youth, Skills and Employment" },

  { id: "ssp-1", name: "EPFO", category: "Social Security & Pensioners" },
  { id: "ssp-2", name: "Atal Pension Yojana", category: "Social Security & Pensioners" },
  { id: "ssp-3", name: "Jeevan Pramaan", category: "Social Security & Pensioners" },

  { id: "pg-1", name: "CPGRAMS", category: "Public Grievance" },
  { id: "pg-2", name: "NCH Helpline", category: "Public Grievance" },
  { id: "pg-3", name: "RTI Online", category: "Public Grievance" },
];

export const ALL_SERVICES = [...UTILITY_SERVICES, ...OTHER_SERVICES];

export function getClassifiedServices(category, search = "") {
  const q = search.trim().toLowerCase();

  if (category === "Utility & Bill Payments") {
    return UTILITY_SERVICES.filter((item) => !q || item.name.toLowerCase().includes(q));
  }

  if (category === "All") {
    const grouped = new Map();
    for (const item of ALL_SERVICES) {
      if (item.aadhaarOnly || item.id === "aadhaar") continue;
      if (q && !item.name.toLowerCase().includes(q)) continue;
      const list = grouped.get(item.category) || [];
      if (list.length < 3) {
        list.push(item);
        grouped.set(item.category, list);
      }
    }
    return Array.from(grouped.values()).flat();
  }

  return ALL_SERVICES.filter(
    (item) =>
      item.category === category &&
      !item.aadhaarOnly &&
      item.id !== "aadhaar" &&
      (!q || item.name.toLowerCase().includes(q))
  ).slice(0, 3);
}
