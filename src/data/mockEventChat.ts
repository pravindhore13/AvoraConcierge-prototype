export type EventChatMessage = {
  id: string;
  from: string;
  text: string;
  at: string;
  eventLabel: string;
};

/** Live event / arrangement chat surfaces on Member Today tab */
export const eventChatSeed: EventChatMessage[] = [
  {
    id: "ec-1",
    from: "DIFC Manager · Sara",
    text: "Your Gate Avenue table is being confirmed for Friday 20:30 — quiet corner, no photos.",
    at: "10:18",
    eventLabel: "Dining · Gate Avenue",
  },
  {
    id: "ec-2",
    from: "Avora AI",
    text: "CIO Outlook seats are held. Shall I arrange chauffeur DIFC → Family Wealth Centre?",
    at: "10:22",
    eventLabel: "Leader talk · CIO Outlook",
  },
  {
    id: "ec-3",
    from: "EA · Amira",
    text: "Please keep the Friday Ferrari pickup discreet — Gate, not hotel lobby.",
    at: "10:31",
    eventLabel: "Mobility · Ferrari evening",
  },
];
