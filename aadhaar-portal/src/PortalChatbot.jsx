import { useState } from "react";

const STARTERS = {
  en: ["Why is the link locked?", "Cross-sign rule", "90-day validity"],
  hi: ["लिंक लॉक क्यों है?", "क्रॉस-साइन नियम", "90 दिन का नियम"],
  te: ["లింక్ ఎందుకు లాక్ అయింది?", "క్రాస్-సైన్ నియమం", "90 రోజుల నియమం"],
};

const REPLIES = {
  en: {
    default: "Upload your 10th certificate first, then the form. The official link unlocks only on a 9/9 PASS.",
    link: "Redirect protection keeps the official portal locked until all 9 checks pass.",
    sign: "The cross-sign should start near the center below the neck and extend onto the paper.",
  },
  hi: {
    default: "पहले 10वीं की मार्कशीट और फिर फॉर्म अपलोड करें। सभी 9 जांच पास होने पर ही आधिकारिक लिंक खुलेगा।",
    link: "सभी 9 जांच पास होने तक रीडायरेक्ट सुरक्षा के कारण आधिकारिक लिंक लॉक रहता है।",
    sign: "क्रॉस-साइन गर्दन के नीचे बीच से शुरू होकर कागज तक जाना चाहिए।",
  },
  te: {
    default: "ముందు 10వ తరగతి సర్టిఫికెట్, తర్వాత ఫారమ్ అప్‌లోడ్ చేయండి. 9 చెక్‌లు PASS అయితేనే లింక్ తెరుచుకుంటుంది.",
    link: "అన్ని 9 తనిఖీలు పాస్ అయ్యే వరకు అధికారిక లింక్ లాక్‌లో ఉంటుంది.",
    sign: "క్రాస్-సైన్ మెడ కింద మధ్య నుంచి ప్రారంభమై పేపర్ మీదకు వెళ్లాలి.",
  },
};

export default function PortalChatbot({ lang = "en", apiBase = "" }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");

    const bank = REPLIES[lang] || REPLIES.en;
    let reply = bank.default;
    if (/link|lock|లాక్|लॉक/i.test(trimmed)) reply = bank.link;
    if (/sign|cross|साइन|సైన్/i.test(trimmed)) reply = bank.sign;

    if (apiBase) {
      try {
        const res = await fetch(`${apiBase}/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, lang }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) reply = data.reply;
        }
      } catch {
        // Keep local trilingual fallback if offline or cold-starting.
      }
    }

    setMessages((prev) => [...prev, { role: "bot", text: reply }]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 rounded-2xl border bg-white p-3 shadow-xl">
          <div className="mb-2 flex items-center justify-between text-sm font-semibold">
            <span>{lang === "hi" ? "सहायक चैटबॉट" : lang === "te" ? "సహాయక చాట్‌బాట్" : "Portal Assistant"}</span>
            <button type="button" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="mb-2 flex flex-wrap gap-1">
            {(STARTERS[lang] || STARTERS.en).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="rounded-full border px-2 py-0.5 text-xs"
              >
                {q}
              </button>
            ))}
          </div>
          <div className="max-h-48 space-y-2 overflow-y-auto text-xs">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right font-medium" : "text-slate-700"}>
                {m.text}
              </div>
            ))}
          </div>
          <form
            className="mt-2 flex gap-1"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 rounded border px-2 py-1 text-xs"
              placeholder={lang === "hi" ? "प्रश्न लिखें..." : lang === "te" ? "ప్రశ్న రాయండి..." : "Ask a question..."}
            />
            <button type="submit" className="rounded bg-emerald-700 px-2.5 py-1 text-xs text-white">
              Send
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-full bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white shadow-lg"
      >
        {lang === "hi" ? "चैट" : lang === "te" ? "చాట్" : "Chat"}
      </button>
    </div>
  );
}
