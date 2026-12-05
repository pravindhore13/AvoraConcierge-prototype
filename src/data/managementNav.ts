export type NavItem = {
  label: string;
  path: string;
  live?: boolean;
  description: string;
};

export type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

export const managementNav: NavGroup[] = [
  {
    id: "desk",
    label: "Desk",
    items: [
      {
        label: "Overview",
        path: "/management/overview",
        live: true,
        description:
          "Six KPI cards, request graphs, top requesters, recent joiners and renewals.",
      },
      {
        label: "Member assist",
        path: "/management/member-assist",
        live: true,
        description:
          "Inbound call desk — search member, preferences, AI suggestions.",
      },
      {
        label: "Live queue",
        path: "/management",
        live: true,
        description:
          "Triage member intents, update status, and keep arrangements moving.",
      },
      {
        label: "Enquiries",
        path: "/management/enquiries",
        live: true,
        description:
          "Soft asks and exploratory requests before they become full arrangements.",
      },
      {
        label: "Messages",
        path: "/management/messages",
        live: true,
        description:
          "Discreet threads with members and EAs under DIFC privacy rules.",
      },
    ],
  },
  {
    id: "people",
    label: "People",
    items: [
      {
        label: "Members",
        path: "/management/members",
        live: true,
        description:
          "Member directory with tastes, preferences, EA contacts, and discretion flags.",
      },
      {
        label: "Onboarding",
        path: "/management/onboarding",
        live: true,
        description:
          "Bring new DIFC members into Avora — prefs intake, EA link, welcome pack.",
      },
      {
        label: "Introductions",
        path: "/management/introductions",
        live: true,
        description:
          "Warm intro requests, consent tracking, and outcome notes.",
      },
    ],
  },
  {
    id: "delivery",
    label: "Delivery",
    items: [
      {
        label: "Arrangements",
        path: "/management/arrangements",
        live: true,
        description:
          "Searchable history of active and past fulfillments beyond the live queue.",
      },
      {
        label: "Calendar & events",
        path: "/management/calendar",
        live: true,
        description:
          "Leader talks, business meets, and lifestyle holds across the member book.",
      },
      {
        label: "Vendors",
        path: "/management/vendors",
        live: true,
        description:
          "Vetted partners for mobility, dining, tickets — rates, notes, performance.",
      },
    ],
  },
  {
    id: "money",
    label: "Money",
    items: [
      {
        label: "Payments & billing",
        path: "/management/payments",
        live: true,
        description:
          "Charge to family office or membership, approvals, and invoice records.",
      },
      {
        label: "Payment history",
        path: "/management/payment-history",
        live: true,
        description:
          "Settled charges, refunds, and statements by member or period.",
      },
    ],
  },
  {
    id: "control",
    label: "Control",
    items: [
      {
        label: "SLA & quality",
        path: "/management/sla",
        live: true,
        description:
          "Response times, reopen rate, and manager scorecards.",
      },
      {
        label: "Insights",
        path: "/management/insights",
        live: true,
        description:
          "Volume by category, gold/polo demand patterns, and peak hours.",
      },
      {
        label: "Settings",
        path: "/management/settings",
        live: true,
        description:
          "Teams, roles, categories, notifications, and DIFC tenant config.",
      },
    ],
  },
];

/** Live queue owns /management and /management/requests/* */
export function isLiveQueuePath(pathname: string): boolean {
  return (
    pathname === "/management" || pathname.startsWith("/management/requests")
  );
}

export function isNavItemActive(pathname: string, item: NavItem): boolean {
  if (item.path === "/management") {
    return isLiveQueuePath(pathname);
  }
  return pathname === item.path || pathname.startsWith(`${item.path}/`);
}

export function findNavItem(pathname: string): NavItem | undefined {
  if (isLiveQueuePath(pathname)) {
    return managementNav
      .flatMap((g) => g.items)
      .find((i) => i.path === "/management");
  }
  for (const group of managementNav) {
    for (const item of group.items) {
      if (pathname === item.path || pathname.startsWith(`${item.path}/`)) {
        return item;
      }
    }
  }
  return undefined;
}
