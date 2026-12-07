import jobsJson from "@/data/jobs.json";
import mostaqlJson from "@/data/mostaql.json";
import runsJson from "@/data/runs.json";
import profileJson from "@/data/profile.json";

export type Status = "found" | "prepared" | "applied" | "interview" | "offer" | "rejected" | "skipped";

export type Job = {
  id: string;
  title: string;
  company: string;
  city: string;
  country: CountryCode;
  platform: string;
  url: string;
  postedAt: string | null;
  salary: string | null;
  seniority: "Associate" | "Mid" | "Senior" | "Lead";
  tags: string[];
  applyMethod: "email" | "form" | "portal" | "linkedin";
  status: Status;
  match: number | null;
  foundAt: string;
  coverLetter: string | null;
  answers: { q: string; a: string }[];
  note?: string;
};

export type MostaqlProject = {
  id: string;
  title: string;
  url: string;
  category: string;
  budgetMin: number;
  budgetMax: number;
  proposals: number | null;
  postedAt: string | null;
  note?: string;
  match: number;
  suggestedPrice: number;
  suggestedDays: number;
  proposal: string;
  answers: { q: string; a: string }[];
  questionsForClient: string[];
  status: "new" | "submitted" | "won" | "lost" | "skipped";
};

export type Run = {
  id: string;
  date: string;
  found: number;
  prepared: number;
  applied: number;
  emailsSent: number;
  sources: string[];
  summary: string;
};

export type Profile = {
  name: string;
  headline: string;
  cvUploaded: boolean;
  scheduled: boolean;
  countries: CountryCode[];
  seniority: string[];
  roles?: string[];
  runTime: string;
  timezone: string;
  emailMode: "draft" | "auto";
  remote: boolean;
};

export const COUNTRIES = {
  AE: { name: "UAE", flag: "🇦🇪" },
  SA: { name: "Saudi Arabia", flag: "🇸🇦" },
  QA: { name: "Qatar", flag: "🇶🇦" },
  KW: { name: "Kuwait", flag: "🇰🇼" },
  BH: { name: "Bahrain", flag: "🇧🇭" },
  OM: { name: "Oman", flag: "🇴🇲" },
  JO: { name: "Jordan", flag: "🇯🇴" },
  LB: { name: "Lebanon", flag: "🇱🇧" },
} as const;
export type CountryCode = keyof typeof COUNTRIES;

export const STATUS_META: Record<Status, { label: string; variant: "default" | "secondary" | "outline" | "success" | "warning" | "info" | "danger"; dot: string }> = {
  found: { label: "Found", variant: "secondary", dot: "bg-slate-400" },
  prepared: { label: "Prepared", variant: "info", dot: "bg-sky-400" },
  applied: { label: "Applied", variant: "default", dot: "bg-violet-400" },
  interview: { label: "Interview", variant: "warning", dot: "bg-amber-400" },
  offer: { label: "Offer", variant: "success", dot: "bg-emerald-400" },
  rejected: { label: "Rejected", variant: "danger", dot: "bg-rose-400" },
  skipped: { label: "Skipped", variant: "outline", dot: "bg-zinc-500" },
};

export const PIPELINE: Status[] = ["found", "prepared", "applied", "interview", "offer"];

export const jobs = jobsJson as Job[];
export const mostaql = mostaqlJson as MostaqlProject[];
export const runs = runsJson as Run[];
export const profile = profileJson as Profile;
