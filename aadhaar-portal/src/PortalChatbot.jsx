import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Send,
  Sparkles,
  RotateCcw,
  ShieldCheck,
  FileCheck2,
  Clock,
  Lock,
  HelpCircle,
  ChevronRight,
  Bot,
} from "lucide-react";

const BOT_COPY = {
  en: {
    name: "AskSeva",
    subtitle: "AI Verification Assistant • Online",
    greeting:
      "Namaste! I'm AskSeva, your pre-screener guide. Pick a quick topic below or ask about your documents, cross-sign rule, or audit score.",
    placeholder: "Ask about cross-sign, validity, PoA...",
    quickTitle: "Popular topics",
    fabLabel: "AskSeva",
    fabSub: "Need help?",
    disclaimer: "Prototype guide only • Do not enter your 12-digit number.",
    resetLabel: "Reset chat",
    topics: [
      {
        id: "locked",
        label: "Why is the link locked?",
        icon: Lock,
        reply:
          "The official UIDAI link stays locked until your application passes all pre-screener checks in Step 4. Fix every flagged rule shown in red, re-upload a clear scan, and the button unlocks automatically.",
      },
      {
        id: "cross_sign",
        label: "Cross-sign rule",
        icon: FileCheck2,
        reply:
          "The certifier's cross-signature must start near the center just below the neck/shoulder on your photo and extend smoothly onto the paper form—without covering your face or eyes.",
      },
      {
        id: "validity",
        label: "90-day validity",
        icon: Clock,
        reply:
          "A standard certificate/form for Aadhaar address updates is valid for 90 days from the date of issue. Make sure the issue date is clearly visible, properly filled, and within 3 months.",
      },
      {
        id: "poa",
        label: "Accepted PoA documents",
        icon: ShieldCheck,
        reply:
          "You can use a Passport, Voter ID, recent Utility Bill (electricity/water/gas), Bank Statement/Passbook, or Rent Agreement. Your full name must match your 10th marksheet exactly.",
      },
      {
        id: "score",
        label: "How audit score works",
        icon: HelpCircle,
        reply:
          "Each verification rule (name match, signature placement, date validity, image clarity) contributes to your score out of 100. A PASS status with no critical flags clears you to proceed.",
      },
    ],
    fallback:
      "I can help with the 10th marksheet step, Proof of Address documents, cross-sign rule, 90-day validity, locked official link, or your audit score. Try tapping one of the quick topics above!",
  },
  hi: {
    name: "आस्कसेवा (AskSeva)",
    subtitle: "AI सत्यापन सहायक • ऑनलाइन",
    greeting:
      "नमस्ते! मैं आस्कसेवा हूँ। नीचे दिए गए किसी विषय को चुनें या क्रॉस-साइन नियम, 90-दिन की वैधता, या अपने दस्तावेज़ों के बारे में पूछें।",
    placeholder: "क्रॉस-साइन, वैधता या PoA के बारे में पूछें...",
    quickTitle: "प्रमुख विषय",
    fabLabel: "AskSeva",
    fabSub: "मदद चाहिए?",
    disclaimer: "केवल प्रोटोटाइप गाइड • अपना 12-अंकों का नंबर न लिखें।",
    resetLabel: "चैट रीसेट करें",
    topics: [
      {
        id: "locked",
        label: "लिंक लॉक क्यों है?",
        icon: Lock,
        reply:
          "आधिकारिक पोर्टल का लिंक तब तक लॉक रहता है जब तक आपका फॉर्म स्टेप 4 के सभी प्री-स्क्रीनर नियम पास नहीं कर लेता। लाल रंग में दिखाए गए नियमों को ठीक करके दोबारा अपलोड करें।",
      },
      {
        id: "cross_sign",
        label: "क्रॉस-साइन नियम",
        icon: FileCheck2,
        reply:
          "अधिकारी का क्रॉस-साइन फोटो पर गर्दन के ठीक नीचे बीच से शुरू होकर कागज़ (फॉर्म) तक जाना चाहिए। हस्ताक्षर चेहरे या आँखों के ऊपर नहीं होना चाहिए।",
      },
      {
        id: "validity",
        label: "90-दिन की वैधता",
        icon: Clock,
        reply:
          "पता अपडेट के लिए जारी किया गया प्रमाणपत्र जारी तिथि से 90 दिनों (3 महीने) तक मान्य होता है। तारीख साफ़ दिखनी चाहिए।",
      },
      {
        id: "poa",
        label: "मान्य पता प्रमाण (PoA)",
        icon: ShieldCheck,
        reply:
          "पासपोर्ट, वोटर आईडी, हालिया बिजली/पानी/गैस बिल, बैंक स्टेटमेंट या रेंट एग्रीमेंट मान्य हैं। आपका नाम 10वीं की मार्कशीट से बिल्कुल मेल खाना चाहिए।",
      },
      {
        id: "score",
        label: "ऑडिट स्कोर कैसे बनता है?",
        icon: HelpCircle,
        reply:
          "नाम मिलान, हस्ताक्षर की स्थिति, तारीख की वैधता और फोटो की स्पष्टता के आधार पर 100 में से स्कोर मिलता है। PASS आने पर ही आगे का लिंक खुलता है।",
      },
    ],
    fallback:
      "मैं क्रॉस-साइन नियम, 90-दिन की वैधता, लॉक लिंक, PoA दस्तावेज़ या ऑडिट स्कोर में मदद कर सकता हूँ। ऊपर दिए गए बटन आज़माएँ!",
  },
  te: {
    name: "ఆస్క్‌సేవ (AskSeva)",
    subtitle: "AI ధృవీకరణ సహాయకుడు • ఆన్‌లైన్",
    greeting:
      "నమస్కారం! నేను ఆస్క్‌సేవను. క్రాస్-సైన్ నియమం, 90 రోజుల చెల్లుబాటు, PoA పత్రాలు లేదా ఆడిట్ స్కోర్ గురించి అడగండి.",
    placeholder: "క్రాస్-సైన్, చెల్లుబాటు లేదా PoA గురించి అడగండి...",
    quickTitle: "ప్రధాన అంశాలు",
    fabLabel: "AskSeva",
    fabSub: "సహాయం కావాలా?",
    disclaimer: "ప్రోటోటైప్ గైడ్ మాత్రమే • మీ 12 అంకెల సంఖ్యను నమోదు చేయవద్దు.",
    resetLabel: "చాట్ రీసెట్",
    topics: [
      {
        id: "locked",
        label: "లింక్ లాక్ ఎందుకు ఉంది?",
        icon: Lock,
        reply:
          "స్టెప్ 4లోని అన్ని ప్రీ-స్క్రీనర్ నియమాలు PASS అయ్యే వరకు అధికారిక పోర్టల్ లింక్ లాక్‌లో ఉంటుంది. ఎరుపు రంగులో చూపిన లోపాలను సరిచేసి మళ్లీ అప్‌లోడ్ చేయండి.",
      },
      {
        id: "cross_sign",
        label: "క్రాస్-సైన్ నియమం",
        icon: FileCheck2,
        reply:
          "అధికారి క్రాస్-సైన్ ఫోటోపై మెడ కింద మధ్య నుండి మొదలై పేపర్ ఫారమ్‌పైకి కొనసాగాలి. ముఖం లేదా కళ్లపై సంతకం పడకూడదు.",
      },
      {
        id: "validity",
        label: "90 రోజుల చెల్లుబాటు",
        icon: Clock,
        reply:
          "చిరునామా అప్‌డేట్ సర్టిఫికెట్ జారీ చేసిన తేదీ నుండి 90 రోజుల పాటు చెల్లుబాటు అవుతుంది. తేదీ స్పష్టంగా కనిపించాలి.",
      },
      {
        id: "poa",
        label: "ఆమోదించబడిన PoA పత్రాలు",
        icon: ShieldCheck,
        reply:
          "పాస్‌పోర్ట్, ఓటర్ ఐడీ, ఇటీవలి యుటిలిటీ బిల్లు, బ్యాంక్ స్టేట్‌మెంట్ లేదా రెంట్ అగ్రిమెంట్ ఉపయోగించవచ్చు. మీ పేరు 10వ తరగతి మార్కుల షీట్‌తో సరిపోలాలి.",
      },
      {
        id: "score",
        label: "ఆడిట్ స్కోర్ వివరాలు",
        icon: HelpCircle,
        reply:
          "పేరు సరిపోలిక, సంతకం స్థానం, తేదీ చెల్లుబాటు, ఫోటో స్పష్టత ఆధారంగా 100కి స్కోర్ ఇవ్వబడుతుంది. PASS వస్తేనే అధికారిక లింక్ ఓపెన్ అవుతుంది.",
      },
    ],
    fallback:
      "క్రాస్-సైన్ నియమం, 90 రోజుల చెల్లుబాటు, లాక్ అయిన లింక్, PoA పత్రాలు లేదా ఆడిట్ స్కోర్ గురించి పైన ఉన్న అంశాలను ఎంచుకోండి!",
  },
};

function getTimeStamp() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function PortalChatbot({ lang = "en", currentView = "home", step = 1 }) {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: copy.greeting, time: getTimeStamp() },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    setMessages([{ from: "bot", text: copy.greeting, time: getTimeStamp() }]);
  }, [lang, copy.greeting]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const pushReply = (userText, botText) => {
    setMessages((prev) => [...prev, { from: "user", text: userText, time: getTimeStamp() }]);
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: botText, time: getTimeStamp() }]);
      setTyping(false);
    }, 350);
  };

  const handleTopicClick = (topic) => {
    if (typing) return;
    pushReply(topic.label, topic.reply);
  };

  const handleReset = () => {
    setTyping(false);
    setMessages([{ from: "bot", text: copy.greeting, time: getTimeStamp() }]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || typing) return;
    setInput("");

    const lower = text.toLowerCase();
    let reply = copy.fallback;

    if (lower.includes("lock") || lower.includes("button") || lower.includes("proceed") || lower.includes("link")) {
      reply = copy.topics[0].reply;
    } else if (lower.includes("cross") || lower.includes("sign") || lower.includes("signature") || lower.includes("neck")) {
      reply = copy.topics[1].reply;
    } else if (lower.includes("90") || lower.includes("valid") || lower.includes("expire") || lower.includes("date")) {
      reply = copy.topics[2].reply;
    } else if (lower.includes("poa") || lower.includes("doc") || lower.includes("passport") || lower.includes("bill") || lower.includes("address")) {
      reply = copy.topics[3].reply;
    } else if (lower.includes("score") || lower.includes("audit") || lower.includes("pass") || lower.includes("fail") || lower.includes("step")) {
      reply = `${copy.topics[4].reply} (Currently on view: ${currentView}, Step ${step})`;
    }

    pushReply(text, reply);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open ? (
        <div className="w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[80vh] bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-indigo-950/20 flex flex-col overflow-hidden animate-reveal">
          {/* Branded Header (AskDISHA style) */}
          <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 text-white px-4 py-3.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
                <Bot className="w-5 h-5 text-amber-300" />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-indigo-950" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-extrabold tracking-tight truncate">{copy.name}</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-300/30 px-1.5 py-0.5 rounded-full">
                    AI
                  </span>
                </div>
                <p className="text-[11px] text-indigo-200/90 truncate">{copy.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title={copy.resetLabel}
                aria-label={copy.resetLabel}
                className="p-2 rounded-xl text-indigo-200 hover:text-white hover:bg-white/10 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="p-2 rounded-xl text-indigo-200 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div className="flex-1 overflow-y-auto bg-slate-50/70 px-3.5 py-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                    m.from === "user"
                      ? "bg-indigo-700 text-white rounded-2xl rounded-br-sm"
                      : "bg-white text-slate-800 border border-slate-200/80 rounded-2xl rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">{m.time}</span>
              </div>
            ))}

            {typing && (
              <div className="flex items-start">
                <div className="bg-white border border-slate-200/80 rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:240ms]" />
                </div>
              </div>
            )}

            {/* Quick Action Cards */}
            <div className="pt-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 px-1">
                <Sparkles className="w-3 h-3 text-indigo-600" />
                {copy.quickTitle}
              </div>
              <div className="space-y-1.5">
                {copy.topics.map((topic) => {
                  const Icon = topic.icon;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicClick(topic)}
                      className="w-full bg-white hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-300 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-left transition group shadow-2xs"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 group-hover:bg-indigo-700 group-hover:text-white transition">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-semibold text-slate-800 truncate">
                          {topic.label}
                        </span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-700 group-hover:translate-x-0.5 transition shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <div className="bg-white border-t border-slate-200/80 px-3 pt-2.5 pb-2 shrink-0">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={copy.placeholder}
                className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/15 transition"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white p-2.5 rounded-xl transition shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[10px] text-slate-400 text-center mt-1.5">{copy.disclaimer}</p>
          </div>
        </div>
      ) : (
        /* Floating AskDISHA-style Launcher Pill */
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2.5 bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 hover:from-indigo-900 hover:to-slate-800 text-white pl-2.5 pr-4 py-2 rounded-full shadow-2xl shadow-indigo-950/35 border border-white/15 transition hover:-translate-y-0.5"
        >
          <span className="relative w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-amber-300 group-hover:scale-110 transition" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-indigo-950 animate-pulse" />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-xs font-extrabold tracking-tight">{copy.fabLabel}</span>
            <span className="block text-[10px] text-indigo-200">{copy.fabSub}</span>
          </span>
        </button>
      )}
    </div>
  );
}
