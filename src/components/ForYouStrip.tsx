import { useEffect, useMemo, useState } from "react";
import { memberProfile, type TasteTag } from "../data/mockMember";
import {
  getForYouEvents,
  type PictorialEvent,
} from "../data/mockEvents";
import { useRequestStore } from "../store/RequestStore";
import { EventCard } from "./EventCard";
import "./ForYouStrip.css";

interface ForYouStripProps {
  activeTaste: TasteTag | null;
  onSelectTaste: (tag: TasteTag | null) => void;
}

export function ForYouStrip({ activeTaste, onSelectTaste }: ForYouStripProps) {
  const [toast, setToast] = useState<string | null>(null);
  const { addRequest } = useRequestStore();
  const base = useMemo(() => getForYouEvents(), []);

  const items = useMemo(() => {
    if (!activeTaste) return base;
    const scored = [...base].sort((a, b) => {
      const as = a.tasteTags.includes(activeTaste) ? 1 : 0;
      const bs = b.tasteTags.includes(activeTaste) ? 1 : 0;
      return bs - as;
    });
    return scored.filter((e) => e.tasteTags.includes(activeTaste)).length
      ? scored.filter((e) => e.tasteTags.includes(activeTaste))
      : scored;
  }, [activeTaste, base]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  function requestAccess(event: PictorialEvent) {
    addRequest(
      `Access request · ${event.title} · ${event.when} · ${event.where} · ${event.access}`,
    );
    setToast("Request sent");
  }

  return (
    <section className="foryou fade-in-up stagger-2">
      {toast ? (
        <div className="foryou__toast fade-in" role="status">
          {toast}
        </div>
      ) : null}

      <div className="foryou__head">
        <div>
          <h2 className="section-title">For you</h2>
          <p className="section-sub">
            Matched to your history
            {activeTaste ? (
              <>
                {" "}
                · showing more like <strong>{activeTaste}</strong>
              </>
            ) : (
              <> · gold, polo, VIP hospitality</>
            )}
          </p>
        </div>
        {activeTaste ? (
          <button
            type="button"
            className="foryou__clear"
            onClick={() => onSelectTaste(null)}
          >
            Clear filter
          </button>
        ) : null}
      </div>

      <div className="foryou__signals">
        <span className="foryou__signals-label">Because you liked</span>
        {memberProfile.history.slice(0, 3).map((h) => (
          <button
            key={h.id}
            type="button"
            className={`signal-chip ${
              activeTaste && h.tags.includes(activeTaste)
                ? "signal-chip--active"
                : ""
            }`}
            onClick={() => {
              const preferred =
                h.tags.find((t) => t === "gold" || t === "polo") ?? h.tags[0];
              onSelectTaste(preferred === activeTaste ? null : preferred);
            }}
          >
            {h.label}
          </button>
        ))}
        <button
          type="button"
          className={`signal-chip signal-chip--gold ${
            activeTaste === "gold" ? "signal-chip--active" : ""
          }`}
          onClick={() => onSelectTaste(activeTaste === "gold" ? null : "gold")}
        >
          Gold taste
        </button>
        <button
          type="button"
          className={`signal-chip ${
            activeTaste === "polo" ? "signal-chip--active" : ""
          }`}
          onClick={() => onSelectTaste(activeTaste === "polo" ? null : "polo")}
        >
          Polo
        </button>
      </div>

      <div className="foryou__grid foryou__grid--events">
        {items.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            variant="member"
            onRequest={requestAccess}
          />
        ))}
      </div>
    </section>
  );
}
