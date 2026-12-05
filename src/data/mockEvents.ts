import type { TasteTag } from "./mockMember";

export type EventCategory = "sport" | "concert";

export type PictorialEvent = {
  id: string;
  title: string;
  category: EventCategory;
  genre: string;
  when: string;
  where: string;
  city: string;
  imageUrl: string;
  access: string;
  hospitality: string;
  venueDetails: string;
  notes: string;
  status: "Available" | "Hold" | "Limited";
  /** Used by Member “For you” personalization */
  tasteTags: TasteTag[];
};

/** Sports + live experiences — AvoraHQ-aligned mock catalogue */
export const pictorialEvents: PictorialEvent[] = [
  {
    id: "ev-f1-ad",
    title: "Abu Dhabi Grand Prix",
    category: "sport",
    genre: "Formula One",
    when: "4–6 Dec 2026",
    where: "Yas Marina Circuit",
    city: "Abu Dhabi",
    imageUrl:
      "https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1200&q=80",
    access: "W Garage Terrace · Turns 12–13 sightlines",
    hospitality: "Premium suite dining · guest hosting lounge",
    venueDetails:
      "Yas Marina Circuit on Yas Island. Race weekend extends beyond the track — arrival windows, terrace hospitality, and after-hours routing held as one sequence.",
    notes: "Concert night on Sunday — Chainsmokers & The Script energy after the flag.",
    status: "Hold",
    tasteTags: ["gold", "vip", "mobility", "leaders"],
  },
  {
    id: "ev-cricket",
    title: "Championship cricket final",
    category: "sport",
    genre: "Cricket",
    when: "Sat · 14:00",
    where: "Dubai International Stadium",
    city: "Dubai",
    imageUrl:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80",
    access: "Corporate box · mid-wicket view",
    hospitality: "Full match catering · private host desk",
    venueDetails:
      "Open-air stadium hospitality with climate-controlled lounge and pitch-facing terrace. Guest list managed discreetly for family office parties.",
    notes: "Chauffeur staging at Gate 3 recommended.",
    status: "Available",
    tasteTags: ["vip", "gold", "leaders"],
  },
  {
    id: "ev-football",
    title: "Elite football night",
    category: "sport",
    genre: "Football",
    when: "Wed · 19:45",
    where: "Stadium hospitality club",
    city: "Riyadh",
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    access: "Pitch-side premium seats + lounge",
    hospitality: "Pre-match supper · half-time service",
    venueDetails:
      "Club-level hospitality with dedicated entrance, security lane, and post-match holding room for client conversations.",
    notes: "Ideal for investor hosting — quiet after-match table available.",
    status: "Limited",
    tasteTags: ["vip", "quiet", "leaders"],
  },
  {
    id: "ev-tennis",
    title: "Desert tennis classic",
    category: "sport",
    genre: "Tennis",
    when: "Fri–Sun · day sessions",
    where: "Aviation Club courts",
    city: "Dubai",
    imageUrl:
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80",
    access: "Centre-court hospitality suite",
    hospitality: "Day-long buffet · shaded terrace",
    venueDetails:
      "Centre court suite with private washrooms and guest escort from drop-off to seat. Flexible for afternoon-only attendance.",
    notes: "Pair with Gate Village dinner on Friday.",
    status: "Available",
    tasteTags: ["polo", "quiet", "gold"],
  },
  {
    id: "ev-concert-1",
    title: "Headline concert night",
    category: "concert",
    genre: "Live music",
    when: "Sat · 21:00",
    where: "Coca-Cola Arena",
    city: "Dubai",
    imageUrl:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
    access: "VIP pit / lower bowl premium",
    hospitality: "Artist-lounge style pre-show reception",
    venueDetails:
      "Arena VIP route from car to lounge to seats. Sightlines curated for guest of honour; after-show exit staged separately from general egress.",
    notes: "Privacy preference: no photography in lounge.",
    status: "Available",
    tasteTags: ["vip", "gold", "quiet"],
  },
  {
    id: "ev-concert-2",
    title: "Yas after-race live set",
    category: "concert",
    genre: "Festival / EDM",
    when: "Sun · 6 Dec · evening",
    where: "Yas Island live stage",
    city: "Abu Dhabi",
    imageUrl:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=80",
    access: "VIP viewing deck + backstage hospitality path",
    hospitality: "Champagne service · reserved lounge pods",
    venueDetails:
      "Extends the GP weekend into a live experience. Movement from circuit hospitality to stage deck timed as one Avora route.",
    notes: "Pairs with Abu Dhabi Grand Prix hold.",
    status: "Hold",
    tasteTags: ["gold", "vip", "mobility"],
  },
  {
    id: "ev-festival",
    title: "Desert festival weekend",
    category: "concert",
    genre: "Festival",
    when: "Fri–Sat · night programme",
    where: "Al Qudra festival grounds",
    city: "Dubai",
    imageUrl:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    access: "Artist-tier guest credentials",
    hospitality: "Air-cooled lounge · private rest pods",
    venueDetails:
      "Festival access with quiet recovery space between sets. Transfers, guest wristbands, and overnight contingency held by desk.",
    notes: "NextGen / founder groups preferred.",
    status: "Limited",
    tasteTags: ["leaders", "vip"],
  },
  {
    id: "ev-golf",
    title: "Championship golf Sunday",
    category: "sport",
    genre: "Golf",
    when: "Sun · 07:30 shotgun",
    where: "Emirates Golf Club",
    city: "Dubai",
    imageUrl:
      "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1200&q=80",
    access: "Clubhouse hospitality + featured hole pavilion",
    hospitality: "Brunch pavilion · shaded viewing",
    venueDetails:
      "Morning shotgun with pavilion hospitality on a signature hole. Ideal for discreet LP conversations between groups.",
    notes: "Cart and caddie protocol arranged on request.",
    status: "Available",
    tasteTags: ["polo", "quiet", "gold", "leaders"],
  },
  {
    id: "ev-tomorrowland",
    title: "Tomorrowland",
    category: "concert",
    genre: "Festival / EDM",
    when: "Fri–Sun · Jul 2027",
    where: "De Schorre",
    city: "Boom, Belgium",
    imageUrl:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
    access: "DreamVille exclusive · Friendship Garden path",
    hospitality: "Private lodge · dedicated host · quiet recovery suite",
    venueDetails:
      "Full-weekend festival routing — airport meet, DreamVille lodging, stage-side hospitality, and staged egress after the closing set. Guest credentials and wristbands managed as one sequence.",
    notes: "International flight windows held; privacy preference for founder groups.",
    status: "Limited",
    tasteTags: ["vip", "gold", "leaders", "mobility"],
  },
  {
    id: "ev-ucl-final",
    title: "UEFA Champions League Final",
    category: "sport",
    genre: "Football",
    when: "Sat · May 2027 · 21:00",
    where: "Final stadium · UEFA hospitality",
    city: "Europe",
    imageUrl:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80",
    access: "UEFA Club · pitch-facing premium seats",
    hospitality: "Pre-match supper · half-time service · post-match lounge",
    venueDetails:
      "Flagship European final night. Dedicated entrance lane, corporate box sightlines, and post-whistle holding room for client conversations before city transfer.",
    notes: "Hotel + ground transfer held as one package; kit colours confirmed closer to the draw.",
    status: "Hold",
    tasteTags: ["vip", "gold", "leaders"],
  },
  {
    id: "ev-f1-monaco",
    title: "Monaco Grand Prix",
    category: "sport",
    genre: "Formula One",
    when: "Fri–Sun · May 2027",
    where: "Circuit de Monaco",
    city: "Monte Carlo",
    imageUrl:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    access: "Harbour-view terrace · Casino Square sightlines",
    hospitality: "Yacht-adjacent lounge · champagne service · guest hosting",
    venueDetails:
      "Street-circuit weekend with harbour hospitality, villa or hotel hold, and timed movement between practice, quali, and race. Harbour tender option for discreet arrivals.",
    notes: "Pairs with evening Riviera dining; yacht day available on request.",
    status: "Limited",
    tasteTags: ["gold", "vip", "mobility", "leaders"],
  },
  {
    id: "ev-f1-silverstone",
    title: "British Grand Prix · Silverstone",
    category: "sport",
    genre: "Formula One",
    when: "Fri–Sun · Jul 2027",
    where: "Silverstone Circuit",
    city: "Northamptonshire, UK",
    imageUrl:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    access: "Paddock Club · Hangar & Straight Club options",
    hospitality: "Full race-weekend suite dining · guest desk",
    venueDetails:
      "Home of British motor racing — paddock-level access, suite hospitality overlooking the Hangar Straight, and helicopter or chauffeur staging from London held as one route.",
    notes: "Weather contingency for outdoor terrace; London hotel night optional.",
    status: "Available",
    tasteTags: ["gold", "vip", "mobility", "leaders"],
  },
  {
    id: "ev-parookaville",
    title: "Parookaville",
    category: "concert",
    genre: "Festival / EDM",
    when: "Fri–Sun · Jul 2027",
    where: "Airport Weeze festival grounds",
    city: "Weeze, Germany",
    imageUrl:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    access: "VIP / Golden Circle credentials",
    hospitality: "Air-cooled lounge · private rest pods · host desk",
    venueDetails:
      "Three-day EDM festival with VIP routing from drop-off to stage sightlines. Transfers, guest wristbands, and overnight contingency coordinated by desk.",
    notes: "Strong NextGen / founder group fit; Düsseldorf hotel hold available.",
    status: "Available",
    tasteTags: ["vip", "leaders", "mobility"],
  },
];

/** Personalized “For you” set — gold / polo / VIP leaning first */
export const forYouEventIds = [
  "ev-f1-ad",
  "ev-f1-monaco",
  "ev-ucl-final",
  "ev-tomorrowland",
  "ev-f1-silverstone",
  "ev-concert-2",
  "ev-tennis",
  "ev-golf",
];

export function getForYouEvents() {
  return forYouEventIds
    .map((id) => pictorialEvents.find((e) => e.id === id))
    .filter((e): e is PictorialEvent => Boolean(e));
}
