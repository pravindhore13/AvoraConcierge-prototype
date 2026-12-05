import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { EventGallery } from "../../components/EventGallery";
import { ForYouStrip } from "../../components/ForYouStrip";
import { Greeting } from "../../components/Greeting";
import { IntentComposer } from "../../components/IntentComposer";
import { RequestStatusChip } from "../../components/RequestStatusChip";
import { eventChatSeed } from "../../data/mockEventChat";
import type { TasteTag } from "../../data/mockMember";
import { memberProfile } from "../../data/mockMember";
import { useRequestStore } from "../../store/RequestStore";
import "./Home.css";

type MemberTab = "today" | "past";

export function MemberHome() {
  const [tab, setTab] = useState<MemberTab>("today");
  const [activeTaste, setActiveTaste] = useState<TasteTag | null>(null);
  const [chat, setChat] = useState(eventChatSeed);
  const [chatDraft, setChatDraft] = useState("");
  const { requests } = useRequestStore();

  const pending = useMemo(
    () => requests.filter((r) => r.status !== "Confirmed"),
    [requests],
  );
  const completed = useMemo(
    () => requests.filter((r) => r.status === "Confirmed"),
    [requests],
  );

  function sendChat(e: FormEvent) {
    e.preventDefault();
    const text = chatDraft.trim();
    if (!text) return;
    setChat((prev) => [
      ...prev,
      {
        id: `ec-${Date.now()}`,
        from: memberProfile.fullName,
        text,
        at: "Now",
        eventLabel: "Today · your note",
      },
    ]);
    setChatDraft("");
  }

  return (
    <div className="member-home">
      <div className="member-home__top">
        <Greeting />
        <IntentComposer />
      </div>

      <div className="member-tabs" role="tablist" aria-label="Activity">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "today"}
          className={`member-tabs__btn${tab === "today" ? " member-tabs__btn--active" : ""}`}
          onClick={() => setTab("today")}
        >
          Today
          {pending.length > 0 ? (
            <span className="member-tabs__count">{pending.length}</span>
          ) : null}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "past"}
          className={`member-tabs__btn${tab === "past" ? " member-tabs__btn--active" : ""}`}
          onClick={() => setTab("past")}
        >
          Past
          {completed.length > 0 ? (
            <span className="member-tabs__count member-tabs__count--muted">
              {completed.length}
            </span>
          ) : null}
        </button>
      </div>

      {tab === "today" ? (
        <div className="member-tab-panel fade-in" role="tabpanel">
          <div className="member-home__hero">
            <div className="member-home__primary">
              <section className="today-pending">
                <h2 className="section-title">Today & pending</h2>
                <p className="section-sub">
                  {pending.length
                    ? `${pending.length} open — tap for live status`
                    : "Nothing pending — ask Avora AI above"}
                </p>
                <ul className="arrangements__list">
                  {pending.map((r) => (
                    <li key={r.id}>
                      <Link
                        to={`/member/requests/${r.id}`}
                        className="arrangements__row arrangements__row--inline"
                      >
                        <span className="arrangements__intent">{r.intent}</span>
                        <RequestStatusChip status={r.status} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <EventGallery />
              <ForYouStrip
                activeTaste={activeTaste}
                onSelectTaste={setActiveTaste}
              />
            </div>

            <aside className="event-chat fade-in-up" aria-label="Event chat">
              <div className="event-chat__sticky">
                <h2 className="section-title">Event chat</h2>
                <p className="section-sub">
                  Today’s notes from your manager, EA, and Avora AI
                </p>
                <ul className="event-chat__list">
                  {chat.map((m) => (
                    <li key={m.id} className="event-chat__bubble">
                      <span className="event-chat__event">{m.eventLabel}</span>
                      <strong className="event-chat__from">
                        {m.from} · {m.at}
                      </strong>
                      <p className="event-chat__text">{m.text}</p>
                    </li>
                  ))}
                </ul>
                <form className="event-chat__form" onSubmit={sendChat}>
                  <input
                    className="event-chat__input"
                    placeholder="Reply on today’s thread…"
                    value={chatDraft}
                    onChange={(e) => setChatDraft(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="event-chat__send"
                    disabled={!chatDraft.trim()}
                  >
                    Send
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>
      ) : (
        <div className="member-tab-panel fade-in" role="tabpanel">
          <section className="past-panel">
            <h2 className="section-title">Completed activities</h2>
            <p className="section-sub">
              Confirmed arrangements and earlier history
            </p>

            <h3 className="past-panel__label">Confirmed arrangements</h3>
            <ul className="arrangements__list">
              {completed.length === 0 ? (
                <li className="past-panel__empty">No completed items yet</li>
              ) : (
                completed.map((r) => (
                  <li key={r.id}>
                    <Link
                      to={`/member/requests/${r.id}`}
                      className="arrangements__row arrangements__row--inline"
                    >
                      <span className="arrangements__intent">{r.intent}</span>
                      <RequestStatusChip status={r.status} />
                    </Link>
                  </li>
                ))
              )}
            </ul>

            <h3 className="past-panel__label">Earlier history</h3>
            <ul className="past-history">
              {memberProfile.history.map((h) => (
                <li key={h.id}>
                  <strong>{h.label}</strong>
                  <span>
                    {h.when} · {h.tags.join(" · ")}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
