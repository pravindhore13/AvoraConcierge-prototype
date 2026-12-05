export type TasteTag = "gold" | "polo" | "vip" | "quiet" | "leaders" | "mobility";

export interface Recommendation {
  id: string;
  title: string;
  subtitle: string;
  tags: TasteTag[];
  kind: "experience" | "hospitality" | "sport" | "access";
}

export interface HistoryItem {
  id: string;
  label: string;
  when: string;
  tags: TasteTag[];
}

export interface UpcomingItem {
  id: string;
  title: string;
  when: string;
  where: string;
  type: "business" | "leader" | "family" | "lifestyle";
}

export interface MemberProfile {
  id: string;
  firstName: string;
  honorific: string;
  fullName: string;
  arabicName: string;
  role: string;
  tastes: TasteTag[];
  preferences: string[];
  history: HistoryItem[];
  recommendations: Recommendation[];
  upcoming: UpcomingItem[];
}

export const memberProfile: MemberProfile = {
  id: "mem-khalid",
  firstName: "Khalid",
  honorific: "Sheikh",
  fullName: "Sheikh Khalid Al Rashidi",
  arabicName: "الشيخ خالد الراشدي",
  role: "Family Principal · DIFC Member",
  tastes: ["gold", "polo", "vip", "quiet", "leaders"],
  preferences: [
    "Gold-tier hospitality",
    "Private polo & VIP boxes",
    "Quiet power dining",
    "Leader talks & roundtables",
    "No morning meetings before 10:00",
    "Discretion — no public photos",
  ],
  history: [
    {
      id: "h1",
      label: "Gold Cup hospitality suite",
      when: "3 weeks ago",
      tags: ["gold", "vip", "polo"],
    },
    {
      id: "h2",
      label: "Gate Avenue private dining for six",
      when: "12 days ago",
      tags: ["quiet", "vip"],
    },
    {
      id: "h3",
      label: "Family Wealth Centre CIO Outlook",
      when: "Last month",
      tags: ["leaders"],
    },
    {
      id: "h4",
      label: "Chauffeured Maybach — DIFC to Palm",
      when: "8 days ago",
      tags: ["mobility", "gold"],
    },
  ],
  recommendations: [
    {
      id: "r1",
      title: "Private polo invitational",
      subtitle: "VIP box · Friday afternoon · similar to Gold Cup",
      tags: ["gold", "polo", "vip"],
      kind: "sport",
    },
    {
      id: "r2",
      title: "Gold-tier dining — Gate Village",
      subtitle: "Quiet corner table · no photography",
      tags: ["gold", "quiet", "vip"],
      kind: "hospitality",
    },
    {
      id: "r3",
      title: "Dubai Polo Club day package",
      subtitle: "Matched to your Gold Cup interest",
      tags: ["polo", "gold"],
      kind: "sport",
    },
    {
      id: "r4",
      title: "Yacht Friday — private charter",
      subtitle: "Prestige hospitality after polo weekends",
      tags: ["gold", "vip"],
      kind: "experience",
    },
    {
      id: "r5",
      title: "NextGen leadership salon",
      subtitle: "Curated peers · invitation only",
      tags: ["leaders", "vip"],
      kind: "access",
    },
    {
      id: "r6",
      title: "Private gallop experience",
      subtitle: "Aligned with polo & equestrian taste",
      tags: ["polo", "gold"],
      kind: "sport",
    },
    {
      id: "r7",
      title: "Art Nights private viewing",
      subtitle: "After-hours walk · Gate Village",
      tags: ["quiet", "vip"],
      kind: "experience",
    },
    {
      id: "r8",
      title: "Ferrari evening — Gate to Atlantis",
      subtitle: "Chauffeur optional · gold mobility",
      tags: ["mobility", "gold"],
      kind: "experience",
    },
  ],
  upcoming: [
    {
      id: "u1",
      title: "Business meet — Standard Chartered private desk",
      when: "Tue · 11:30",
      where: "DIFC Gate Building",
      type: "business",
    },
    {
      id: "u2",
      title: "Leader talk: The CIO Outlook",
      when: "Wed · 16:00",
      where: "Family Wealth Centre",
      type: "leader",
    },
    {
      id: "u3",
      title: "Roundtable — Single Family Offices & institutions",
      when: "26 Aug",
      where: "DIFC · MHQ partnership",
      type: "leader",
    },
    {
      id: "u4",
      title: "Private polo invitational hold",
      when: "Fri · 15:00",
      where: "Dubai Polo Club",
      type: "lifestyle",
    },
  ],
};

export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
