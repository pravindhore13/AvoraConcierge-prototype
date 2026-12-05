import { memberProfile, type TasteTag } from "./mockMember";

export type DeskMember = {
  id: string;
  firstName: string;
  honorific: string;
  fullName: string;
  arabicName: string;
  role: string;
  tastes: TasteTag[];
  preferences: string[];
  historyLabels: string[];
  aiSuggestions: string[];
};

export type UrgentItem = {
  id: string;
  memberName: string;
  intent: string;
  age: string;
  assignee: string;
  requestPath?: string;
};

export type SlaBreach = {
  id: string;
  memberName: string;
  intent: string;
  target: string;
  elapsed: string;
  breachType: string;
  requestPath?: string;
};

export type DeskEvent = {
  id: string;
  title: string;
  when: string;
  where: string;
  type: string;
};

export type AiActivity = {
  id: string;
  when: string;
  text: string;
  kind: "suggest" | "sla" | "match" | "summary";
};

export const deskMembers: DeskMember[] = [
  {
    id: memberProfile.id,
    firstName: memberProfile.firstName,
    honorific: memberProfile.honorific,
    fullName: memberProfile.fullName,
    arabicName: memberProfile.arabicName,
    role: memberProfile.role,
    tastes: memberProfile.tastes,
    preferences: memberProfile.preferences,
    historyLabels: memberProfile.history.map((h) => h.label),
    aiSuggestions: [
      "Gold Cup interest → suggest Private polo VIP box Friday",
      "Quiet dining pattern → Gate Village corner table, no photos",
      "CIO Outlook on calendar → offer chauffeur DIFC → venue",
      "Better package: Ferrari evening + Atlantis dinner",
      "Conflict watch: polo Fri 15:00 vs yacht — suggest Sat AM",
    ],
  },
  {
    id: "mem-layla",
    firstName: "Layla",
    honorific: "Sheikha",
    fullName: "Sheikha Layla Al Hashimi",
    arabicName: "الشيخة ليلى الهاشمي",
    role: "NextGen · Family Office",
    tastes: ["leaders", "quiet", "vip"],
    preferences: [
      "Leader talks & NextGen salons",
      "Quiet tables for four",
      "Prefer Gate Village over crowds",
    ],
    historyLabels: [
      "NextGen philanthropy workshop",
      "Private Art Nights viewing",
    ],
    aiSuggestions: [
      "NextGen pattern → offer leadership salon invite",
      "Quiet taste → Gate Village private dining",
      "Pair Art Nights with post-viewing supper",
    ],
  },
  {
    id: "mem-omar",
    firstName: "Omar",
    honorific: "Mr",
    fullName: "Omar Al Maktoum",
    arabicName: "عمر المكتوم",
    role: "CEO · DIFC entity",
    tastes: ["mobility", "gold", "vip"],
    preferences: [
      "Same-day mobility",
      "Gold-tier hospitality",
      "Board dinners, not large events",
    ],
    historyLabels: [
      "Maybach airport transfer",
      "Board dinner — Gate Building",
    ],
    aiSuggestions: [
      "Same-day call → pre-stage chauffeur at Gate",
      "Gold taste → upgrade board dinner seating",
      "Skip mass events; offer private dining only",
    ],
  },
];

export const urgentItems: UrgentItem[] = [
  {
    id: "urg-1",
    memberName: "Sheikh Khalid Al Rashidi",
    intent: "Ferrari this evening — Gate to Atlantis, return by midnight",
    age: "11m",
    assignee: "Unassigned",
    requestPath: "/management/requests/req-seed-1",
  },
  {
    id: "urg-2",
    memberName: "Sheikha Layla Al Hashimi",
    intent: "Private table for 4 in 2 hours — quiet, no photos",
    age: "24m",
    assignee: "Sara M.",
  },
  {
    id: "urg-3",
    memberName: "Omar Al Maktoum",
    intent: "Escalate Golden Visa pack enquiry for family principal",
    age: "38m",
    assignee: "Unassigned",
  },
];

export const slaBreaches: SlaBreach[] = [
  {
    id: "sla-1",
    memberName: "Sheikh Khalid Al Rashidi",
    intent: "Quiet table for four at Gate Avenue — Friday 20:30",
    target: "15m first response",
    elapsed: "42m",
    breachType: "First response",
    requestPath: "/management/requests/req-seed-1",
  },
  {
    id: "sla-2",
    memberName: "Sheikh Khalid Al Rashidi",
    intent: "Hold two seats for The CIO Outlook leader talk",
    target: "2h confirm",
    elapsed: "3h 10m",
    breachType: "Confirm",
    requestPath: "/management/requests/req-seed-2",
  },
];

export const latestEvents: DeskEvent[] = [
  {
    id: "ev-1",
    title: "Leader talk: The CIO Outlook",
    when: "Wed · 16:00",
    where: "Family Wealth Centre",
    type: "Leader talk",
  },
  {
    id: "ev-2",
    title: "Business meet — Standard Chartered",
    when: "Tue · 11:30",
    where: "DIFC Gate Building",
    type: "Business",
  },
  {
    id: "ev-3",
    title: "Private polo invitational hold",
    when: "Fri · 15:00",
    where: "Dubai Polo Club",
    type: "Lifestyle",
  },
  {
    id: "ev-4",
    title: "Art Nights private viewing",
    when: "Thu · 19:00",
    where: "Gate Village",
    type: "Culture",
  },
];

export const aiActivities: AiActivity[] = [
  {
    id: "ai-1",
    when: "2m ago",
    text: "AI ranked 3 polo alternatives for Sheikh Khalid",
    kind: "suggest",
  },
  {
    id: "ai-2",
    when: "8m ago",
    text: "AI flagged SLA risk on Gate Avenue dining",
    kind: "sla",
  },
  {
    id: "ai-3",
    when: "15m ago",
    text: "AI suggested upgrade: Gold taste → VIP hospitality",
    kind: "suggest",
  },
  {
    id: "ai-4",
    when: "32m ago",
    text: "AI matched enquiry “weekend sport” → polo + gallop",
    kind: "match",
  },
  {
    id: "ai-5",
    when: "1h ago",
    text: "AI summarized member prefs for inbound call",
    kind: "summary",
  },
];

export const overviewKpis = {
  urgent: 3,
  slaBreaches: 2,
  openQueue: null as number | null,
  avgResponse: "12m",
  requestsToday: 186,
  renewalsDue: 47,
  membersTotal: "10,018+",
  joinedThisMonth: 128,
};

export const topRequesters = [
  { id: "tr1", name: "Sheikh Khalid Al Rashidi", count: 24, lastAsk: "Ferrari evening" },
  { id: "tr2", name: "Omar Al Maktoum", count: 19, lastAsk: "Airport Maybach" },
  { id: "tr3", name: "Sheikha Layla Al Hashimi", count: 15, lastAsk: "Quiet table ×4" },
  { id: "tr4", name: "Fahad Al Saud", count: 12, lastAsk: "Leader talk seats" },
  { id: "tr5", name: "Noor Al Qasimi", count: 11, lastAsk: "Polo VIP box" },
];

/** Weekly avg requests trend (Mon–Sun) */
export const avgRequestsTrend = [
  { label: "Mon", value: 142 },
  { label: "Tue", value: 168 },
  { label: "Wed", value: 191 },
  { label: "Thu", value: 175 },
  { label: "Fri", value: 210 },
  { label: "Sat", value: 98 },
  { label: "Sun", value: 74 },
];

export const requestsByCategory = [
  { label: "Mobility", value: 32 },
  { label: "Dining", value: 28 },
  { label: "Events", value: 22 },
  { label: "Intros", value: 10 },
  { label: "Residence", value: 8 },
];

export const slaHealthSeries = [
  { label: "Mon", onTime: 92, breached: 8 },
  { label: "Tue", onTime: 88, breached: 12 },
  { label: "Wed", onTime: 95, breached: 5 },
  { label: "Thu", onTime: 90, breached: 10 },
  { label: "Fri", onTime: 84, breached: 16 },
  { label: "Sat", onTime: 97, breached: 3 },
  { label: "Sun", onTime: 96, breached: 4 },
];

export const peakHours = [
  { label: "8", value: 12 },
  { label: "9", value: 28 },
  { label: "10", value: 45 },
  { label: "11", value: 62 },
  { label: "12", value: 55 },
  { label: "13", value: 38 },
  { label: "14", value: 41 },
  { label: "15", value: 58 },
  { label: "16", value: 72 },
  { label: "17", value: 64 },
  { label: "18", value: 49 },
  { label: "19", value: 33 },
];

export const recentJoiners = [
  { id: "rj1", name: "Hessa Al Suwaidi", joined: "2 days ago", tier: "Family Wealth" },
  { id: "rj2", name: "Rashid Al Falasi", joined: "3 days ago", tier: "Corporate" },
  { id: "rj3", name: "Maya Chen", joined: "5 days ago", tier: "FinTech" },
  { id: "rj4", name: "Tariq Al Nuaimi", joined: "1 week ago", tier: "Family Wealth" },
  { id: "rj5", name: "Elena Petrova", joined: "1 week ago", tier: "Private wealth" },
];

export const upcomingRenewals = [
  { id: "ur1", name: "Sheikh Khalid Al Rashidi", renewDate: "18 Mar", daysLeft: 12, tier: "Gold" },
  { id: "ur2", name: "Omar Al Maktoum", renewDate: "22 Mar", daysLeft: 16, tier: "Gold" },
  { id: "ur3", name: "Noor Al Qasimi", renewDate: "28 Mar", daysLeft: 22, tier: "Platinum" },
  { id: "ur4", name: "Fahad Al Saud", renewDate: "2 Apr", daysLeft: 27, tier: "Standard" },
  { id: "ur5", name: "Layla Al Hashimi", renewDate: "9 Apr", daysLeft: 34, tier: "Gold" },
];
