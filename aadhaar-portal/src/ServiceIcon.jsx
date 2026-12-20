import React from "react";
import {
  Train,
  Landmark,
  MapPin,
  HeartPulse,
  Stethoscope,
  ShieldAlert,
  Scale,
  Wheat,
  Sprout,
  GraduationCap,
  Briefcase,
  Award,
  FileCheck2,
  Home,
  Users,
  Baby,
  Building2,
  Zap,
  Droplets,
  Flame,
  Smartphone,
  Wallet,
  Fingerprint,
  FolderLock,
  CreditCard,
  BookOpen,
  Vote,
  MessageSquareWarning,
  PhoneCall,
  FileText,
  Fuel,
  Sparkles,
} from "lucide-react";

const EXACT_ICONS = {
  irctc: { icon: Train, bg: "bg-sky-50 text-sky-700 border-sky-200/80" },
  "delhi tourism": { icon: Landmark, bg: "bg-amber-50 text-amber-700 border-amber-200/80" },
  "rajasthan tours": { icon: MapPin, bg: "bg-orange-50 text-orange-700 border-orange-200/80" },
  abha: { icon: HeartPulse, bg: "bg-rose-50 text-rose-700 border-rose-200/80" },
  "ors patient portal": { icon: Stethoscope, bg: "bg-teal-50 text-teal-700 border-teal-200/80" },
  "ayushman bharat": { icon: ShieldAlert, bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
  "cyber crime portal": { icon: ShieldAlert, bg: "bg-indigo-50 text-indigo-700 border-indigo-200/80" },
  "tele-law": { icon: Scale, bg: "bg-slate-100 text-slate-700 border-slate-200" },
  "esakshya": { icon: FileCheck2, bg: "bg-blue-50 text-blue-700 border-blue-200/80" },
  "mera ration": { icon: Wheat, bg: "bg-amber-50 text-amber-800 border-amber-200/80" },
  "nfsa ration status": { icon: FileCheck2, bg: "bg-yellow-50 text-yellow-800 border-yellow-200/80" },
  "fps locator": { icon: MapPin, bg: "bg-lime-50 text-lime-700 border-lime-200/80" },
  "academic bank of credits": { icon: GraduationCap, bg: "bg-violet-50 text-violet-700 border-violet-200/80" },
  "national career service": { icon: Briefcase, bg: "bg-blue-50 text-blue-700 border-blue-200/80" },
  "skill india digital": { icon: Award, bg: "bg-orange-50 text-orange-700 border-orange-200/80" },
  "e-district portal": { icon: Building2, bg: "bg-indigo-50 text-indigo-700 border-indigo-200/80" },
  "income certificate": { icon: FileText, bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
  "domicile status": { icon: Home, bg: "bg-cyan-50 text-cyan-700 border-cyan-200/80" },
  "sakhi one stop": { icon: Users, bg: "bg-pink-50 text-pink-700 border-pink-200/80" },
  "poshan tracker": { icon: Baby, bg: "bg-amber-50 text-amber-700 border-amber-200/80" },
  "senior citizen help": { icon: HeartPulse, bg: "bg-purple-50 text-purple-700 border-purple-200/80" },
  "pm-kisan": { icon: Sprout, bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
  "e-nam": { icon: Wheat, bg: "bg-lime-50 text-lime-800 border-lime-200/80" },
  "soil health card": { icon: Sprout, bg: "bg-teal-50 text-teal-700 border-teal-200/80" },
  "my bharat": { icon: Sparkles, bg: "bg-orange-50 text-orange-700 border-orange-200/80" },
  apprenticeship: { icon: Briefcase, bg: "bg-sky-50 text-sky-700 border-sky-200/80" },
  "startup india": { icon: Award, bg: "bg-indigo-50 text-indigo-700 border-indigo-200/80" },
  epfo: { icon: Wallet, bg: "bg-blue-50 text-blue-700 border-blue-200/80" },
  "atal pension yojana": { icon: ShieldAlert, bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
  "jeevan pramaan": { icon: Fingerprint, bg: "bg-amber-50 text-amber-700 border-amber-200/80" },
  "cpgrams": { icon: MessageSquareWarning, bg: "bg-rose-50 text-rose-700 border-rose-200/80" },
  "nch helpline": { icon: PhoneCall, bg: "bg-cyan-50 text-cyan-700 border-cyan-200/80" },
  "rti online": { icon: FileText, bg: "bg-slate-100 text-slate-700 border-slate-200" },
  aadhaar: { icon: Fingerprint, bg: "bg-indigo-50 text-indigo-700 border-indigo-200/80" },
  digilocker: { icon: FolderLock, bg: "bg-sky-50 text-sky-700 border-sky-200/80" },
  "pan card services": { icon: CreditCard, bg: "bg-amber-50 text-amber-700 border-amber-200/80" },
  "passport seva": { icon: BookOpen, bg: "bg-blue-50 text-blue-700 border-blue-200/80" },
  "voter id services": { icon: Vote, bg: "bg-violet-50 text-violet-700 border-violet-200/80" },
  "electricity bill": { icon: Zap, bg: "bg-yellow-50 text-yellow-700 border-yellow-200/80" },
  "water bill": { icon: Droplets, bg: "bg-cyan-50 text-cyan-700 border-cyan-200/80" },
  "piped gas bill": { icon: Flame, bg: "bg-orange-50 text-orange-700 border-orange-200/80" },
  "lpg cylinder booking": { icon: Fuel, bg: "bg-red-50 text-red-700 border-red-200/80" },
  "mobile prepaid recharge": { icon: Smartphone, bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
  digipin: { icon: MapPin, bg: "bg-indigo-50 text-indigo-700 border-indigo-200/80" },
  "indian oil": { icon: Fuel, bg: "bg-orange-50 text-orange-700 border-orange-200/80" },
  "hp gas": { icon: Flame, bg: "bg-blue-50 text-blue-700 border-blue-200/80" },
};

const CATEGORY_FALLBACK = [
  { match: "utility", icon: Zap, bg: "bg-amber-50 text-amber-700 border-amber-200/80" },
  { match: "health", icon: HeartPulse, bg: "bg-rose-50 text-rose-700 border-rose-200/80" },
  { match: "police", icon: ShieldAlert, bg: "bg-indigo-50 text-indigo-700 border-indigo-200/80" },
  { match: "ration", icon: Wheat, bg: "bg-lime-50 text-lime-800 border-lime-200/80" },
  { match: "education", icon: GraduationCap, bg: "bg-violet-50 text-violet-700 border-violet-200/80" },
  { match: "district", icon: Building2, bg: "bg-cyan-50 text-cyan-700 border-cyan-200/80" },
  { match: "farmer", icon: Sprout, bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
  { match: "youth", icon: Briefcase, bg: "bg-sky-50 text-sky-700 border-sky-200/80" },
  { match: "social", icon: Users, bg: "bg-purple-50 text-purple-700 border-purple-200/80" },
  { match: "grievance", icon: MessageSquareWarning, bg: "bg-rose-50 text-rose-700 border-rose-200/80" },
];

export default function ServiceIcon({ name = "", category = "", size = "md" }) {
  const key = name.trim().toLowerCase();
  const cat = category.trim().toLowerCase();

  let spec = EXACT_ICONS[key];
  if (!spec) {
    const found = CATEGORY_FALLBACK.find((c) => cat.includes(c.match));
    spec = found
      ? { icon: found.icon, bg: found.bg }
      : { icon: Building2, bg: "bg-slate-100 text-slate-700 border-slate-200" };
  }

  const Icon = spec.icon;
  const boxClass =
    size === "sm"
      ? "w-9 h-9 rounded-xl"
      : "w-11 h-11 rounded-2xl";
  const iconClass = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  return (
    <span
      className={`inline-flex items-center justify-center border shrink-0 shadow-2xs ${boxClass} ${spec.bg}`}
    >
      <Icon className={iconClass} />
    </span>
  );
}
