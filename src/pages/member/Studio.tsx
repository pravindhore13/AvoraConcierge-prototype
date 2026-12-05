import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  memberProfile,
  type Recommendation,
  type TasteTag,
} from "../../data/mockMember";
import { eventChatSeed } from "../../data/mockEventChat";
import { pictorialEvents } from "../../data/mockEvents";
import { EventGallery } from "../../components/EventGallery";
import { useRequestStore } from "../../store/RequestStore";
import "./Studio.css";

type Mood = {
  id: string;
  label: string;
  swatch: string;
  vars: Record<string, string>;
};

const moods: Mood[] = [
  {
    id: "oasis",
    label: "Oasis",
    swatch: "linear-gradient(135deg, #0f3d3e, #c4a574)",
    vars: {
      "--studio-bg": "#f3efe6",
      "--studio-surface": "#fffcf7",
      "--studio-ink": "#14201f",
      "--studio-muted": "#5c6b69",
      "--studio-accent": "#0f6b66",
      "--studio-accent-2": "#c4a574",
      "--studio-glow": "#7ec8c0",
      "--studio-glow-2": "#e8c99a",
      "--studio-chip": "#e4f3f1",
    },
  },
  {
    id: "ember",
    label: "Ember",
    swatch: "linear-gradient(135deg, #1c1410, #c45c26)",
    vars: {
      "--studio-bg": "#1a1411",
      "--studio-surface": "#241c18",
      "--studio-ink": "#f6ebe3",
      "--studio-muted": "#b7a79c",
      "--studio-accent": "#e07a3d",
      "--studio-accent-2": "#d4a574",
      "--studio-glow": "#c45c26",
      "--studio-glow-2": "#6b3a22",
      "--studio-chip": "#332720",
    },
  },
  {
    id: "lagoon",
    label: "Lagoon",
    swatch: "linear-gradient(135deg, #123a5c, #5ec8d8)",
    vars: {
      "--studio-bg": "#eef6fa",
      "--studio-surface": "#ffffff",
      "--studio-ink": "#0d2438",
      "--studio-muted": "#5a7388",
      "--studio-accent": "#1a6f9a",
      "--studio-accent-2": "#3db8c9",
      "--studio-glow": "#7fd4e4",
      "--studio-glow-2": "#a8c4de",
      "--studio-chip": "#e3f2f8",
    },
  },
  {
    id: "orchid",
    label: "Orchid night",
    swatch: "linear-gradient(135deg, #1a1224, #b56b9a)",
    vars: {
      "--studio-bg": "#120e18",
      "--studio-surface": "#1c1624",
      "--studio-ink": "#f4eef8",
      "--studio-muted": "#b3a6c0",
      "--studio-accent": "#c97bb0",
      "--studio-accent-2": "#7d6bb0",
      "--studio-glow": "#8b5f9e",
      "--studio-glow-2": "#3d2a55",
      "--studio-chip": "#2a2135",
    },
  },
];

function matchesQuery(rec: Recommendation, q: string): boolean {
  const hay = `${rec.title} ${rec.subtitle} ${rec.kind} ${rec.tags.join(" ")}`.toLowerCase();
  return q.split(/\s+/).filter(Boolean).every((token) => hay.includes(token));
}

export function MemberStudio() {
  const [moodId, setMoodId] = useState("oasis");
  const [tab, setTab] = useState<"pulse" | "orbit" | "archive">("pulse");
  const [intent, setIntent] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [askDate, setAskDate] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeTaste, setActiveTaste] = useState<TasteTag | "all">("all");
  const [chatOpen, setChatOpen] = useState(true);
  const [chat, setChat] = useState(eventChatSeed);
  const [chatDraft, setChatDraft] = useState("");
  const [flipId, setFlipId] = useState<string | null>(null);
  const { requests, addRequest } = useRequestStore();

  const mood = moods.find((m) => m.id === moodId) ?? moods[0];

  useEffect(() => {
    const root = document.documentElement;
    const keys = Object.keys(mood.vars);
    Object.entries(mood.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    return () => {
      keys.forEach((k) => root.style.removeProperty(k));
    };
  }, [mood]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const query = intent.trim().toLowerCase();
  const matches = useMemo(() => {
    if (query.length < 2) return [];
    return memberProfile.recommendations.filter((r) => matchesQuery(r, query));
  }, [query]);
  const noMatch = query.length >= 2 && matches.length === 0;

  const pending = requests.filter((r) => r.status !== "Confirmed");
  const completed = requests.filter((r) => r.status === "Confirmed");

  const tasteCards = useMemo(() => {
    if (activeTaste === "all") return memberProfile.recommendations;
    return memberProfile.recommendations.filter((r) =>
      r.tags.includes(activeTaste),
    );
  }, [activeTaste]);

  function finishSend(text: string) {
    const created = addRequest(text);
    if (!created) return;
    setIntent("");
    setPreferredDate("");
    setAskDate(false);
    setToast("Request sent");
    setTab("pulse");
  }

  function onAskSubmit(e: FormEvent) {
    e.preventDefault();
    const text = intent.trim();
    if (!text) return;
    if (noMatch && !askDate) {
      setAskDate(true);
      return;
    }
    if (noMatch && askDate) {
      if (!preferredDate) return;
      finishSend(`${text} · Preferred date: ${preferredDate}`);
      return;
    }
    finishSend(text);
  }

  function sendChat(e: FormEvent) {
    e.preventDefault();
    if (!chatDraft.trim()) return;
    setChat((prev) => [
      ...prev,
      {
        id: `ec-${Date.now()}`,
        from: memberProfile.firstName,
        text: chatDraft.trim(),
        at: "Now",
        eventLabel: "Studio · live",
      },
    ]);
    setChatDraft("");
  }

  return (
    <div className="studio fade-in-up">
      {toast ? (
        <div className="studio__toast" role="status">
          {toast}
        </div>
      ) : null}

      <section className="studio__hero">
        <div>
          <p className="studio__eyebrow">Member Studio · color playground</p>
          <h1 className="studio__title">
            {memberProfile.honorific} {memberProfile.firstName}, explore your
            evening
          </h1>
          <p className="studio__sub">
            Interactive member surface — flip cards, mood colors, live orbit
            chat. Classic white portal stays at{" "}
            <strong>Classic member</strong>.
          </p>
        </div>
        <div className="studio__moods" aria-label="Explore colors">
          {moods.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`studio__mood${moodId === m.id ? " studio__mood--on" : ""}`}
              onClick={() => setMoodId(m.id)}
              title={m.label}
            >
              <span
                className="studio__mood-swatch"
                style={{ background: m.swatch }}
              />
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </section>

      <form className="studio__ask" onSubmit={onAskSubmit}>
        <div className="studio__ask-glow" />
        <label className="studio__ask-label" htmlFor="studio-ask">
          Ask Avora Studio
        </label>
        <textarea
          id="studio-ask"
          rows={2}
          placeholder="polo · Ferrari · dining — or type something new"
          value={intent}
          onChange={(e) => {
            setIntent(e.target.value);
            if (e.target.value.trim().length < 2) {
              setAskDate(false);
              setPreferredDate("");
            }
          }}
        />
        {matches.length > 0 ? (
          <div className="studio__ask-matches">
            {matches.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => finishSend(`${m.title} — ${m.subtitle}`)}
              >
                {m.title}
              </button>
            ))}
          </div>
        ) : null}
        {noMatch && !askDate ? (
          <p className="studio__ask-note">
            No list match — Continue asks for a preferred date.
          </p>
        ) : null}
        {askDate ? (
          <div className="studio__ask-date">
            <label htmlFor="studio-date">Preferred date</label>
            <input
              id="studio-date"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
            />
          </div>
        ) : null}
        <button
          type="submit"
          className="studio__ask-send"
          disabled={!intent.trim() || (askDate && !preferredDate)}
        >
          {askDate ? "Send request" : noMatch ? "Continue" : "Send"}
        </button>
      </form>

      <div className="studio__dock" role="tablist">
        {(
          [
            ["pulse", "Pulse", pending.length],
            ["orbit", "Orbit", pictorialEvents.length],
            ["archive", "Archive", completed.length],
          ] as const
        ).map(([id, label, count]) => (
          <button
            key={id}
            type="button"
            role="tab"
            className={`studio__dock-btn${tab === id ? " studio__dock-btn--on" : ""}`}
            onClick={() => setTab(id)}
          >
            {label}
            <em>{count}</em>
          </button>
        ))}
      </div>

      {tab === "pulse" ? (
        <div className="studio__grid fade-in">
          <section className="studio__panel">
            <header className="studio__panel-head">
              <h2>Pending pulse</h2>
              <p>Tap a card to flip details</p>
            </header>
            <div className="studio__cards">
              {pending.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`studio__flip${flipId === r.id ? " studio__flip--on" : ""}`}
                  onClick={() =>
                    setFlipId((id) => (id === r.id ? null : r.id))
                  }
                >
                  <span className="studio__flip-front">
                    <span className="studio__status">{r.status}</span>
                    <strong>{r.intent}</strong>
                  </span>
                  <span className="studio__flip-back">
                    <span>Updated</span>
                    <strong>
                      {new Date(r.updatedAt).toLocaleString()}
                    </strong>
                    <span>In Today pending · desk notified</span>
                  </span>
                </button>
              ))}
              {pending.length === 0 ? (
                <p className="studio__empty">Nothing pending — ask above.</p>
              ) : null}
            </div>

            <div className="studio__tastes">
              <button
                type="button"
                className={activeTaste === "all" ? "on" : ""}
                onClick={() => setActiveTaste("all")}
              >
                All
              </button>
              {memberProfile.tastes.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={activeTaste === t ? "on" : ""}
                  onClick={() => setActiveTaste(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="studio__orbit-cards">
              {tasteCards.slice(0, 6).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="studio__tile"
                  onClick={() => finishSend(`${c.title} — ${c.subtitle}`)}
                >
                  <span>{c.kind}</span>
                  <strong>{c.title}</strong>
                  <em>{c.subtitle}</em>
                </button>
              ))}
            </div>
          </section>

          <aside className={`studio__chat${chatOpen ? "" : " studio__chat--min"}`}>
            <button
              type="button"
              className="studio__chat-toggle"
              onClick={() => setChatOpen((v) => !v)}
            >
              Event chat {chatOpen ? "—" : "+"}
            </button>
            {chatOpen ? (
              <>
                <ul className="studio__chat-list">
                  {chat.map((m) => (
                    <li key={m.id}>
                      <span>{m.eventLabel}</span>
                      <strong>
                        {m.from} · {m.at}
                      </strong>
                      <p>{m.text}</p>
                    </li>
                  ))}
                </ul>
                <form onSubmit={sendChat} className="studio__chat-form">
                  <input
                    value={chatDraft}
                    onChange={(e) => setChatDraft(e.target.value)}
                    placeholder="Reply live…"
                  />
                  <button type="submit" disabled={!chatDraft.trim()}>
                    Send
                  </button>
                </form>
              </>
            ) : null}
          </aside>
        </div>
      ) : null}

      {tab === "orbit" ? (
        <div className="fade-in">
          <EventGallery
            variant="studio"
            title="Orbit · sports & concerts"
            subtitle="Expand a card for venue, access, and hospitality — Request access stays on this page"
          />
        </div>
      ) : null}

      {tab === "archive" ? (
        <section className="studio__panel fade-in">
          <header className="studio__panel-head">
            <h2>Archive</h2>
            <p>Completed arrangements & history</p>
          </header>
          <ul className="studio__archive">
            {completed.map((r) => (
              <li key={r.id}>
                <strong>{r.intent}</strong>
                <span>{r.status}</span>
              </li>
            ))}
            {memberProfile.history.map((h) => (
              <li key={h.id}>
                <strong>{h.label}</strong>
                <span>{h.when}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
