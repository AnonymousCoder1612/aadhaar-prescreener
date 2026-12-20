export default function UpdateAddressHeader({ lang = "en", onBack }) {
  const labels = {
    en: {
      back: "Back to Update Services",
      title: "Update Address",
      subtitle: "In-portal AI audit — official link unlocks only after a verified PASS.",
      privacy: "No digits stored",
    },
    hi: {
      back: "अपडेट सेवाओं पर वापस जाएं",
      title: "पता अपडेट करें",
      subtitle: "पोर्टल के अंदर AI जांच — सत्यापित PASS के बाद ही आधिकारिक लिंक खुलेगा।",
      privacy: "कोई अंक संग्रहीत नहीं",
    },
    te: {
      back: "అప్‌డేట్ సేవలకు తిరిగి వెళ్లండి",
      title: "చిరునామా అప్‌డేట్",
      subtitle: "పోర్టల్‌లో AI తనిఖీ — ధృవీకరించబడిన PASS తర్వాతే అధికారిక లింక్ తెరుచుకుంటుంది.",
      privacy: "అంకెలు నిల్వ చేయబడవు",
    },
  };

  const t = labels[lang] || labels.en;

  return (
    <div className="mb-6">
      <button
        type="button"
        onClick={onBack}
        className="mb-2 text-sm font-medium text-indigo-700 hover:underline"
      >
        ← {t.back}
      </button>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {t.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
            ✓ {t.privacy}
          </span>
        </div>
      </div>
    </div>
  );
}
