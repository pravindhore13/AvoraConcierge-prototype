import { useEffect, useMemo, useState } from "react";
import type { TasteTag } from "../data/mockMember";
import {
  getForYouEvents,
  pictorialEvents,
  type PictorialEvent,
} from "../data/mockEvents";
import { useRequestStore } from "../store/RequestStore";
import { EventCard } from "./EventCard";
import "./EventGallery.css";

type EventGalleryProps = {
  variant?: "member" | "studio" | "management";
  title?: string;
  subtitle?: string;
  filter?: "all" | "sport" | "concert";
  /** Personalized For you catalogue */
  source?: "all" | "foryou";
  /** Optional taste filter (Member assist / For you) */
  tasteFilter?: TasteTag | null;
};

export function EventGallery({
  variant = "member",
  title = "Sports & live experiences",
  subtitle = "Pictorial access — expand any card for venue, hospitality, and notes",
  filter = "all",
  source = "all",
  tasteFilter = null,
}: EventGalleryProps) {
  const [category, setCategory] = useState<"all" | "sport" | "concert">(filter);
  const [toast, setToast] = useState<string | null>(null);
  const [holds, setHolds] = useState<Record<string, string>>({});
  const { addRequest } = useRequestStore();

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const list = useMemo(() => {
    let base = source === "foryou" ? getForYouEvents() : pictorialEvents;
    if (category !== "all") {
      base = base.filter((e) => e.category === category);
    }
    if (tasteFilter) {
      const matched = base.filter((e) => e.tasteTags.includes(tasteFilter));
      base = matched.length ? matched : base;
    }
    return base.map((event) => {
      const hold = holds[event.id];
      if (!hold) return event;
      return {
        ...event,
        status: "Hold" as const,
        access: `${event.access} · ${hold}`,
      };
    });
  }, [source, category, tasteFilter, holds]);

  function requestAccess(event: PictorialEvent) {
    addRequest(
      `Access request · ${event.title} · ${event.when} · ${event.where} · ${event.access}`,
    );
    setToast("Request sent");
  }

  function holdSeat(event: PictorialEvent) {
    setHolds((prev) => ({
      ...prev,
      [event.id]: prev[event.id] ? `${prev[event.id]} · +1 seat` : "1 member hold",
    }));
    setToast(`Hold added · ${event.title}`);
  }

  return (
    <section className={`event-gallery event-gallery--${variant}`}>
      {toast ? (
        <div className="event-gallery__toast fade-in" role="status">
          {toast}
        </div>
      ) : null}
      <div className="event-gallery__head">
        <div>
          <h2 className="section-title">{title}</h2>
          <p className="section-sub">{subtitle}</p>
        </div>
        <div className="event-gallery__filters">
          {(
            [
              ["all", "All"],
              ["sport", "Sports"],
              ["concert", "Concerts"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`event-gallery__filter${category === id ? " event-gallery__filter--on" : ""}`}
              onClick={() => setCategory(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="event-gallery__grid">
        {list.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            variant={variant === "studio" ? "studio" : variant === "management" ? "management" : "member"}
            onRequest={requestAccess}
            onHold={holdSeat}
            onInvite={(e) => setToast(`Invite draft prepared · ${e.title}`)}
          />
        ))}
      </div>
    </section>
  );
}
