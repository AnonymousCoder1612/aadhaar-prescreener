import { useState } from "react";

const COPY = {
  en: {
    heading: "WhatsApp Status Updates",
    desc: "Get your audit result and next step on WhatsApp (no document images or ID digits).",
    phonePlaceholder: "10-digit mobile number (optional)",
    sendLink: "Share on WhatsApp",
    optIn: "Send Backend Alert",
    sent: "Queued on backend.",
    invalidPhone: "Enter a valid 10-digit number or leave blank to share.",
    statusText: (status, score) =>
      `Pre-Screener Result: ${status} (${score}/100). Official portal unlocks only on PASS.`,
  },
  hi: {
    heading: "WhatsApp स्टेटस अपडेट",
    desc: "WhatsApp पर अपनी जांच का परिणाम और अगला कदम पाएं (कोई दस्तावेज़ छवि या अंक नहीं)।",
    phonePlaceholder: "10 अंकों का मोबाइल नंबर (वैकल्पिक)",
    sendLink: "WhatsApp पर भेजें",
    optIn: "बैकएंड अलर्ट भेजें",
    sent: "बैकएंड पर कतारबद्ध किया गया।",
    invalidPhone: "मान्य 10 अंकों का नंबर दर्ज करें या खाली छोड़कर साझा करें।",
    statusText: (status, score) =>
      `प्री-स्क्रीनर परिणाम: ${status} (${score}/100)। PASS होने पर ही आधिकारिक लिंक खुलेगा।`,
  },
  te: {
    heading: "WhatsApp స్టేటస్ అప్‌డేట్స్",
    desc: "మీ తనిఖీ ఫలితం మరియు తదుపరి దశలను WhatsAppలో పొందండి (ఫైళ్లు లేదా అంకెలు లేవు).",
    phonePlaceholder: "10-అంకెల మొబైల్ నంబర్ (ఐచ్ఛికం)",
    sendLink: "WhatsAppలో పంపు",
    optIn: "బ్యాకెండ్ అలర్ట్ పంపు",
    sent: "బ్యాకెండ్‌లో క్యూ చేయబడింది.",
    invalidPhone: "సరైన 10-అంకెల నంబర్ ఇవ్వండి లేదా ఖాళీగా ఉంచి షేర్ చేయండి.",
    statusText: (status, score) =>
      `ప్రీ-స్క్రీనర్ ఫలితం: ${status} (${score}/100). PASS అయితేనే అధికారిక లింక్ తెరుచుకుంటుంది.`,
  },
};

export default function WhatsAppUpdatesCard({
  status = "PENDING",
  score = 0,
  lang = "en",
  apiBase = "",
}) {
  const t = COPY[lang] || COPY.en;
  const [phone, setPhone] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const message = t.statusText(status, score);
  const cleanPhone = phone.replace(/\D/g, "");
  const waHref =
    cleanPhone.length === 10
      ? `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

  async function handleBackendNotify() {
    setFeedback("");
    if (cleanPhone.length !== 10) {
      setFeedback(t.invalidPhone);
      return;
    }
    if (!apiBase) {
      window.open(waHref, "_blank", "noopener,noreferrer");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/notifications/whatsapp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone_e164: `+91${cleanPhone}`,
          status,
          score,
          lang,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setFeedback(t.sent);
    } catch {
      window.open(waHref, "_blank", "noopener,noreferrer");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-900">{t.heading}</h3>
      <p className="mt-1 text-xs text-slate-600">{t.desc}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={t.phonePlaceholder}
          className="min-w-[210px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          {t.sendLink}
        </a>
        <button
          type="button"
          disabled={loading}
          onClick={handleBackendNotify}
          className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
        >
          {loading ? "..." : t.optIn}
        </button>
      </div>

      {feedback && <p className="mt-2 text-xs text-slate-700">{feedback}</p>}
    </div>
  );
}
