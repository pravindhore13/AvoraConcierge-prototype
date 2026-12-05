import { useEffect, useMemo, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  memberProfile,
  type Recommendation,
} from "../data/mockMember";
import { useRequestStore } from "../store/RequestStore";
import "./IntentComposer.css";

function matchesQuery(rec: Recommendation, q: string): boolean {
  const hay = `${rec.title} ${rec.subtitle} ${rec.kind} ${rec.tags.join(" ")}`.toLowerCase();
  return q.split(/\s+/).every((token) => hay.includes(token));
}

export function IntentComposer() {
  const [intent, setIntent] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [askDate, setAskDate] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { addRequest } = useRequestStore();

  const query = intent.trim().toLowerCase();
  const matches = useMemo(() => {
    if (query.length < 2) return [];
    return memberProfile.recommendations.filter((rec) =>
      matchesQuery(rec, query),
    );
  }, [query]);

  const noMatch = query.length >= 2 && matches.length === 0;

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!noMatch) {
      setAskDate(false);
      setPreferredDate("");
    }
  }, [noMatch]);

  function finishSend(text: string) {
    const created = addRequest(text);
    if (!created) return;
    setIntent("");
    setPreferredDate("");
    setAskDate(false);
    setToast("Request sent");
  }

  function selectMatch(rec: Recommendation) {
    finishSend(`${rec.title} — ${rec.subtitle}`);
  }

  function submitTyped() {
    const text = intent.trim();
    if (!text) return;

    if (matches.length > 0) {
      // Prefer picking from list; if they hit Send with matches, send typed wording
      finishSend(text);
      return;
    }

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

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    submitTyped();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitTyped();
    }
  }

  const canSend = Boolean(intent.trim()) && (!askDate || Boolean(preferredDate));

  return (
    <section className="intent fade-in-up stagger-1">
      {toast ? (
        <div className="intent__toast fade-in" role="status">
          {toast}
        </div>
      ) : null}

      <form className="intent__form" onSubmit={handleSubmit}>
        <label className="intent__label" htmlFor="intent-input">
          Ask Avora
        </label>
        <div className={`intent__shell${intent.trim() ? " intent__shell--ready" : ""}`}>
          <p className="intent__ai-hint">Avora AI · search your list, or send a new ask</p>
          <textarea
            id="intent-input"
            className="intent__input"
            rows={3}
            placeholder="Try polo, Ferrari, dining… If nothing matches, we’ll ask your preferred date."
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          {matches.length > 0 ? (
            <ul className="intent__matches" role="listbox" aria-label="Avora AI matches">
              {matches.map((rec) => (
                <li key={rec.id}>
                  <button
                    type="button"
                    className="intent__match"
                    onClick={() => selectMatch(rec)}
                  >
                    <span className="intent__match-kind">{rec.kind}</span>
                    <strong className="intent__match-title">{rec.title}</strong>
                    <span className="intent__match-sub">{rec.subtitle}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {noMatch && !askDate ? (
            <p className="intent__nomatch fade-in">
              No matches in your list — Send will ask for your preferred date,
              then forward your request to the desk.
            </p>
          ) : null}

          {askDate ? (
            <div className="intent__date fade-in">
              <label className="intent__date-label" htmlFor="preferred-date">
                Preferred date
              </label>
              <input
                id="preferred-date"
                className="intent__date-input"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                required
              />
              <p className="intent__date-hint">
                Not in your list — choose when you’d like this arranged.
              </p>
            </div>
          ) : null}

          <div className="intent__toolbar">
            <span className="intent__hint">
              {matches.length > 0
                ? "Select a match to send — you stay on this page"
                : askDate
                  ? "Pick a date, then Send request"
                  : "Enter to continue · Shift+Enter for new line"}
            </span>
            <button
              type="submit"
              className="intent__send"
              disabled={!canSend}
              aria-label="Send to Avora AI"
            >
              <span className="intent__send-label">
                {askDate ? "Send request" : noMatch ? "Continue" : "Send"}
              </span>
              <svg
                className="intent__send-icon"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M3.4 20.6 21 12 3.4 3.4l-.1 6.8L15 12 3.3 13.8z"
                />
              </svg>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
