import { LayoutDashboard, BriefcaseBusiness, KanbanSquare, FileText, CalendarClock, Settings, UserRound } from "lucide-react";
export const NAV = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/jobs", label: "Jobs", icon: BriefcaseBusiness },
  { href: "/pipeline", label: "Pipeline", icon: KanbanSquare },
  { href: "/mostaql", label: "Mostaql", icon: FileText },
  { href: "/resume", label: "Resume", icon: UserRound },
  { href: "/runs", label: "Daily runs", icon: CalendarClock },
  { href: "/settings", label: "Settings", icon: Settings },
];
