import { useEffect, useState } from "react";
import type { PictorialEvent } from "../data/mockEvents";
import "./EventCard.css";

type EventCardProps = {
  event: PictorialEvent;
  variant?: "member" | "management" | "studio";
  onRequest?: (event: PictorialEvent) => void;
  onHold?: (event: PictorialEvent) => void;
  onInvite?: (event: PictorialEvent) => void;
  /** Controlled expand (optional) */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
};

export function EventCard({
  event,
  variant = "member",
  onRequest,
  onHold,
  onInvite,
  open: openProp,
  onOpenChange,
  defaultOpen = false,
}: EventCardProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : internalOpen;

  useEffect(() => {
    if (!controlled) setInternalOpen(defaultOpen);
  }, [defaultOpen, controlled]);

  function setOpen(next: boolean) {
    if (!controlled) setInternalOpen(next);
    onOpenChange?.(next);
  }

  return (
    <article
      className={`event-card event-card--${variant}${open ? " event-card--open" : ""}`}
    >
      <button
        type="button"
        className="event-card__media"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <img src={event.imageUrl} alt="" loading="lazy" />
        <div className="event-card__shade" />
        <div className="event-card__badges">
          <span className={`event-card__cat event-card__cat--${event.category}`}>
            {event.category === "sport" ? "Sports" : "Live experience"}
          </span>
          <span className="event-card__genre">{event.genre}</span>
        </div>
        <div className="event-card__headline">
          <h3>{event.title}</h3>
          <p>
            {event.when} · {event.where}
          </p>
        </div>
      </button>

      <div className="event-card__bar">
        <span
          className={`event-card__status event-card__status--${event.status.toLowerCase()}`}
        >
          {event.status}
        </span>
        <button
          type="button"
          className="event-card__toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Hide details" : "View details"}
          <span aria-hidden="true">{open ? "▴" : "▾"}</span>
        </button>
      </div>

      {open ? (
        <div className="event-card__details fade-in">
          <dl>
            <div>
              <dt>Venue</dt>
              <dd>
                {event.where}, {event.city}
              </dd>
            </div>
            <div>
              <dt>Access</dt>
              <dd>{event.access}</dd>
            </div>
            <div>
              <dt>Hospitality</dt>
              <dd>{event.hospitality}</dd>
            </div>
            <div>
              <dt>Venue details</dt>
              <dd>{event.venueDetails}</dd>
            </div>
            <div>
              <dt>Notes</dt>
              <dd>{event.notes}</dd>
            </div>
          </dl>
          <div className="event-card__actions">
            {variant === "management" ? (
              <>
                <button
                  type="button"
                  className="event-card__cta"
                  onClick={() => onHold?.(event)}
                >
                  Hold seat
                </button>
                <button
                  type="button"
                  className="event-card__cta event-card__cta--ghost"
                  onClick={() => onInvite?.(event)}
                >
                  Draft invite
                </button>
              </>
            ) : (
              <button
                type="button"
                className="event-card__cta"
                onClick={() => onRequest?.(event)}
              >
                Request access
              </button>
            )}
          </div>
        </div>
      ) : null}
    </article>
  );
}
