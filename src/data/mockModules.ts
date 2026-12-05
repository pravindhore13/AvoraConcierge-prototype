export type Enquiry = {
  id: string;
  member: string;
  topic: string;
  channel: string;
  status: "New" | "Working" | "Promoted" | "Closed";
  when: string;
  notes: string;
};

export type MessageThread = {
  id: string;
  member: string;
  preview: string;
  unread: boolean;
  when: string;
  messages: { from: string; text: string; at: string }[];
};

export type DirectoryMember = {
  id: string;
  name: string;
  arabic?: string;
  tier: string;
  status: "Active" | "Onboarding" | "Paused";
  ea: string;
  tastes: string;
  joined: string;
};

export type OnboardingCase = {
  id: string;
  name: string;
  step: string;
  progress: number;
  owner: string;
  due: string;
};

export type Introduction = {
  id: string;
  from: string;
  to: string;
  purpose: string;
  consent: "Pending" | "Granted" | "Declined";
  status: "Open" | "Connected" | "Closed";
};

export type ArrangementRecord = {
  id: string;
  member: string;
  intent: string;
  category: string;
  status: "Received" | "Arranging" | "Confirmed" | "Cancelled";
  when: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  when: string;
  where: string;
  type: string;
  seats?: string;
};

export type Vendor = {
  id: string;
  name: string;
  category: string;
  rating: number;
  sla: string;
  status: "Preferred" | "Active" | "Review";
  contact: string;
};

export type PaymentItem = {
  id: string;
  member: string;
  description: string;
  amount: string;
  status: "Pending approval" | "Approved" | "Invoiced";
  due: string;
};

export type PaymentHistoryItem = {
  id: string;
  member: string;
  description: string;
  amount: string;
  settled: string;
  method: string;
};

export type SlaRow = {
  id: string;
  metric: string;
  target: string;
  actual: string;
  status: "On track" | "At risk" | "Breached";
};

export type ManagerScore = {
  id: string;
  name: string;
  handled: number;
  avgResponse: string;
  nps: number;
};

export const seedEnquiries: Enquiry[] = [
  {
    id: "enq-1",
    member: "Sheikh Khalid Al Rashidi",
    topic: "Weekend polo options similar to Gold Cup",
    channel: "Call",
    status: "New",
    when: "12m ago",
    notes: "Exploring only — do not book yet.",
  },
  {
    id: "enq-2",
    member: "Sheikha Layla Al Hashimi",
    topic: "NextGen salon guest list access",
    channel: "EA WhatsApp",
    status: "Working",
    when: "1h ago",
    notes: "Wants soft intro path, not hard invite.",
  },
  {
    id: "enq-3",
    member: "Omar Al Maktoum",
    topic: "Board dinner venues near Gate",
    channel: "Email",
    status: "New",
    when: "3h ago",
    notes: "Max 8 guests, no photography.",
  },
  {
    id: "enq-4",
    member: "Noor Al Qasimi",
    topic: "Art Nights private viewing slots",
    channel: "Member app",
    status: "Promoted",
    when: "Yesterday",
    notes: "Promoted to arrangement ARR-204.",
  },
];

export const seedMessages: MessageThread[] = [
  {
    id: "msg-1",
    member: "Sheikh Khalid Al Rashidi",
    preview: "Please keep the Ferrari discreet — no hotel lobby wait.",
    unread: true,
    when: "8m ago",
    messages: [
      {
        from: "EA · Amira",
        text: "Confirming evening mobility for the Sheikh.",
        at: "10:02",
      },
      {
        from: "DIFC Manager",
        text: "Noted — Gate pickup, no lobby wait.",
        at: "10:05",
      },
      {
        from: "EA · Amira",
        text: "Please keep the Ferrari discreet — no hotel lobby wait.",
        at: "10:11",
      },
    ],
  },
  {
    id: "msg-2",
    member: "Omar Al Maktoum",
    preview: "Can we move the board dinner to 20:00?",
    unread: true,
    when: "35m ago",
    messages: [
      {
        from: "Omar",
        text: "Can we move the board dinner to 20:00?",
        at: "09:40",
      },
    ],
  },
  {
    id: "msg-3",
    member: "Sheikha Layla Al Hashimi",
    preview: "Thank you — the quiet table was perfect.",
    unread: false,
    when: "Yesterday",
    messages: [
      {
        from: "Layla",
        text: "Thank you — the quiet table was perfect.",
        at: "21:14",
      },
      {
        from: "DIFC Manager",
        text: "Glad it worked. We’ll keep the same profile.",
        at: "21:20",
      },
    ],
  },
];

export const seedMembers: DirectoryMember[] = [
  {
    id: "mem-khalid",
    name: "Sheikh Khalid Al Rashidi",
    arabic: "الشيخ خالد الراشدي",
    tier: "Gold",
    status: "Active",
    ea: "Amira H.",
    tastes: "gold · polo · quiet · leaders",
    joined: "Jan 2024",
  },
  {
    id: "mem-layla",
    name: "Sheikha Layla Al Hashimi",
    arabic: "الشيخة ليلى الهاشمي",
    tier: "Gold",
    status: "Active",
    ea: "Nora K.",
    tastes: "leaders · quiet · vip",
    joined: "Jun 2024",
  },
  {
    id: "mem-omar",
    name: "Omar Al Maktoum",
    tier: "Platinum",
    status: "Active",
    ea: "Self",
    tastes: "mobility · gold · vip",
    joined: "Mar 2023",
  },
  {
    id: "mem-hessa",
    name: "Hessa Al Suwaidi",
    tier: "Family Wealth",
    status: "Onboarding",
    ea: "Pending",
    tastes: "—",
    joined: "2 days ago",
  },
  {
    id: "mem-maya",
    name: "Maya Chen",
    tier: "FinTech",
    status: "Active",
    ea: "James L.",
    tastes: "events · dining",
    joined: "5 days ago",
  },
];

export const seedOnboarding: OnboardingCase[] = [
  {
    id: "ob-1",
    name: "Hessa Al Suwaidi",
    step: "Preferences intake",
    progress: 40,
    owner: "Sara M.",
    due: "Today",
  },
  {
    id: "ob-2",
    name: "Rashid Al Falasi",
    step: "EA link + discretion flags",
    progress: 65,
    owner: "Sara M.",
    due: "Tomorrow",
  },
  {
    id: "ob-3",
    name: "Elena Petrova",
    step: "Welcome pack sent",
    progress: 85,
    owner: "Yusuf A.",
    due: "Fri",
  },
];

export const seedIntroductions: Introduction[] = [
  {
    id: "intro-1",
    from: "Sheikh Khalid Al Rashidi",
    to: "Family office banking desk",
    purpose: "Custody relationship exploration",
    consent: "Granted",
    status: "Open",
  },
  {
    id: "intro-2",
    from: "Sheikha Layla Al Hashimi",
    to: "NextGen salon host",
    purpose: "Peer leadership circle",
    consent: "Pending",
    status: "Open",
  },
  {
    id: "intro-3",
    from: "Omar Al Maktoum",
    to: "Private aviation partner",
    purpose: "Same-day charter options",
    consent: "Granted",
    status: "Connected",
  },
];

export const seedArrangements: ArrangementRecord[] = [
  {
    id: "arr-1",
    member: "Sheikh Khalid Al Rashidi",
    intent: "Quiet table for four — Gate Avenue Friday",
    category: "Dining",
    status: "Arranging",
    when: "Today",
  },
  {
    id: "arr-2",
    member: "Sheikh Khalid Al Rashidi",
    intent: "CIO Outlook leader talk seats ×2",
    category: "Events",
    status: "Confirmed",
    when: "Yesterday",
  },
  {
    id: "arr-3",
    member: "Omar Al Maktoum",
    intent: "Maybach DXB → DIFC",
    category: "Mobility",
    status: "Confirmed",
    when: "2 days ago",
  },
  {
    id: "arr-4",
    member: "Sheikha Layla Al Hashimi",
    intent: "Art Nights private viewing",
    category: "Culture",
    status: "Received",
    when: "3 days ago",
  },
];

export const seedCalendar: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "Leader talk: The CIO Outlook",
    when: "Wed · 16:00",
    where: "Family Wealth Centre",
    type: "Leader talk",
    seats: "2 holds — Khalid",
  },
  {
    id: "cal-2",
    title: "Business meet — Standard Chartered",
    when: "Tue · 11:30",
    where: "DIFC Gate Building",
    type: "Business",
  },
  {
    id: "cal-3",
    title: "Private polo invitational",
    when: "Fri · 15:00",
    where: "Dubai Polo Club",
    type: "Lifestyle",
    seats: "VIP box hold",
  },
  {
    id: "cal-4",
    title: "Art Nights private viewing",
    when: "Thu · 19:00",
    where: "Gate Village",
    type: "Culture",
  },
];

export const seedVendors: Vendor[] = [
  {
    id: "ven-1",
    name: "Elite Motor Concierge",
    category: "Mobility",
    rating: 4.9,
    sla: "45m staging",
    status: "Preferred",
    contact: "ops@elite-motor.ae",
  },
  {
    id: "ven-2",
    name: "Gate Village Reserve Desk",
    category: "Dining",
    rating: 4.8,
    sla: "Same-day tables",
    status: "Preferred",
    contact: "vip@gatereserve.ae",
  },
  {
    id: "ven-3",
    name: "Polo Hospitality Co.",
    category: "Sport",
    rating: 4.7,
    sla: "48h box confirm",
    status: "Active",
    contact: "boxes@polohosp.ae",
  },
  {
    id: "ven-4",
    name: "Atlas Ticketing",
    category: "Events",
    rating: 4.4,
    sla: "4h VIP tickets",
    status: "Review",
    contact: "vip@atlas-tix.ae",
  },
];

export const seedPayments: PaymentItem[] = [
  {
    id: "pay-1",
    member: "Sheikh Khalid Al Rashidi",
    description: "Ferrari evening package",
    amount: "AED 8,400",
    status: "Pending approval",
    due: "Today",
  },
  {
    id: "pay-2",
    member: "Omar Al Maktoum",
    description: "Board dinner — Gate Village",
    amount: "AED 6,200",
    status: "Approved",
    due: "Tomorrow",
  },
  {
    id: "pay-3",
    member: "Sheikha Layla Al Hashimi",
    description: "Membership add-on · EA seat",
    amount: "AED 12,000",
    status: "Invoiced",
    due: "28 Mar",
  },
];

export const seedPaymentHistory: PaymentHistoryItem[] = [
  {
    id: "ph-1",
    member: "Sheikh Khalid Al Rashidi",
    description: "Gold Cup hospitality suite",
    amount: "AED 24,000",
    settled: "12 Feb",
    method: "FO invoice",
  },
  {
    id: "ph-2",
    member: "Omar Al Maktoum",
    description: "Maybach transfers ×4",
    amount: "AED 3,600",
    settled: "28 Feb",
    method: "Card on file",
  },
  {
    id: "ph-3",
    member: "Noor Al Qasimi",
    description: "Annual membership renewal",
    amount: "AED 95,000",
    settled: "1 Mar",
    method: "Wire",
  },
  {
    id: "ph-4",
    member: "Sheikha Layla Al Hashimi",
    description: "Art Nights private viewing",
    amount: "AED 1,800",
    settled: "3 Mar",
    method: "FO invoice",
  },
];

export const seedSlaRows: SlaRow[] = [
  {
    id: "sla-m1",
    metric: "First response",
    target: "15m",
    actual: "12m",
    status: "On track",
  },
  {
    id: "sla-m2",
    metric: "Confirm arrangement",
    target: "2h",
    actual: "2h 40m",
    status: "Breached",
  },
  {
    id: "sla-m3",
    metric: "Urgent mobility",
    target: "30m",
    actual: "28m",
    status: "At risk",
  },
  {
    id: "sla-m4",
    metric: "Enquiry follow-up",
    target: "4h",
    actual: "3h 10m",
    status: "On track",
  },
];

export const seedManagerScores: ManagerScore[] = [
  { id: "ms-1", name: "Sara M.", handled: 48, avgResponse: "9m", nps: 74 },
  { id: "ms-2", name: "Yusuf A.", handled: 41, avgResponse: "11m", nps: 71 },
  { id: "ms-3", name: "Hana R.", handled: 36, avgResponse: "14m", nps: 68 },
];

export const seedInsightCategories = [
  { label: "Mobility", value: 32 },
  { label: "Dining", value: 28 },
  { label: "Events", value: 22 },
  { label: "Polo / sport", value: 11 },
  { label: "Intros", value: 7 },
];

export const seedSettings = {
  tenant: "DIFC Family Wealth Concierge",
  timezone: "Asia/Dubai",
  languages: "English · Arabic",
  notifications: true,
  discretionDefault: true,
  categories: ["Mobility", "Dining", "Events", "Intros", "Residence", "Culture"],
  team: [
    { name: "Sara M.", role: "Lead concierge" },
    { name: "Yusuf A.", role: "Concierge" },
    { name: "Hana R.", role: "Concierge" },
    { name: "Admin Desk", role: "Platform admin" },
  ],
};
