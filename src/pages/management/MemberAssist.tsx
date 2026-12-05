import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { EventGallery } from "../../components/EventGallery";
import { deskMembers, type DeskMember } from "../../data/mockOverview";
import type { TasteTag } from "../../data/mockMember";
import "./MemberAssist.css";

export function ManagementMemberAssist() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<DeskMember | null>(null);
  const [usedSuggestion, setUsedSuggestion] = useState<string | null>(null);
  const [tasteFilter, setTasteFilter] = useState<TasteTag | null>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return deskMembers;
    return deskMembers.filter(
      (m) =>
        m.fullName.toLowerCase().includes(q) ||
        m.firstName.toLowerCase().includes(q) ||
        m.arabicName.includes(query.trim()),
    );
  }, [query]);

  return (
    <div className="assist fade-in-up">
      <header className="assist__header">
        <div>
          <h1 className="assist__title">Member assist</h1>
          <p className="assist__sub">
            Inbound call desk — search a member, see their choices, pictorial
            For you events, AI suggestions
          </p>
        </div>
        <Link to="/management/overview" className="assist__link">
          Back to Overview
        </Link>
      </header>

      <div className="assist__grid">
        <section className="assist__panel">
          <div className="assist__panel-head">
            <h2>Find member</h2>
            <span className="assist__ai-badge">AI assist · prototype</span>
          </div>
          <p className="assist__hint">
            They called? Enter the name, choose from the list, act from their
            profile.
          </p>
          <input
            className="assist__search"
            type="search"
            placeholder="Enter name — Khalid, Layla, Omar…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(null);
              setUsedSuggestion(null);
              setTasteFilter(null);
            }}
            autoComplete="off"
            autoFocus
          />
          <ul className="assist__member-list">
            {matches.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  className={`assist__member ${
                    selected?.id === m.id ? "assist__member--active" : ""
                  }`}
                  onClick={() => {
                    setSelected(m);
                    setUsedSuggestion(null);
                    setTasteFilter(m.tastes[0] ?? null);
                  }}
                >
                  <span className="assist__member-name">{m.fullName}</span>
                  <span className="assist__member-meta">{m.role}</span>
                  <span className="assist__member-tastes">
                    {m.tastes.slice(0, 4).join(" · ")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="assist__panel assist__pulse-panel">
          {selected ? (
            <div className="assist__pulse fade-in">
              <div className="assist__pulse-top">
                <div>
                  <p className="assist__pulse-ar">{selected.arabicName}</p>
                  <h2 className="assist__pulse-name">{selected.fullName}</h2>
                  <p className="assist__pulse-role">{selected.role}</p>
                </div>
                <Link to="/management" className="assist__pulse-cta">
                  New arrangement
                </Link>
              </div>

              <h3 className="assist__pulse-label">Their choices</h3>
              <ul className="assist__chips">
                {selected.preferences.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <h3 className="assist__pulse-label">History signals</h3>
              <ul className="assist__history">
                {selected.historyLabels.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <h3 className="assist__pulse-label">Taste filter for events</h3>
              <div className="assist__taste-row">
                {selected.tastes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`assist__taste${tasteFilter === t ? " assist__taste--on" : ""}`}
                    onClick={() =>
                      setTasteFilter(tasteFilter === t ? null : t)
                    }
                  >
                    {t}
                  </button>
                ))}
              </div>

              <h3 className="assist__pulse-label">AI suggestions</h3>
              <ul className="assist__ai-list">
                {selected.aiSuggestions.map((s) => (
                  <li key={s}>
                    <span>{s}</span>
                    <button
                      type="button"
                      className="assist__use"
                      onClick={() => setUsedSuggestion(s)}
                    >
                      Use
                    </button>
                  </li>
                ))}
              </ul>
              {usedSuggestion ? (
                <p className="assist__used fade-in">
                  Draft ready: “{usedSuggestion}” — continue in Live queue.
                </p>
              ) : null}
            </div>
          ) : (
            <div className="assist__empty">
              <p className="assist__empty-title">Select a member</p>
              <p className="assist__empty-copy">
                Their preferences, pictorial For you events, and AI suggestions
                will open here for the call.
              </p>
            </div>
          )}
        </section>
      </div>

      {selected ? (
        <div className="assist__events fade-in">
          <EventGallery
            variant="management"
            source="foryou"
            tasteFilter={tasteFilter}
            title={`For you · ${selected.firstName}`}
            subtitle="Same pictorial layout as Member — expand for venue details, then Hold seat or Draft invite"
          />
        </div>
      ) : (
        <div className="assist__events">
          <EventGallery
            variant="management"
            source="all"
            title="Sports & live experiences"
            subtitle="Browse while waiting for a call — expand cards for venue, access, hospitality"
          />
        </div>
      )}
    </div>
  );
}
