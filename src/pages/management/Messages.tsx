import { useState } from "react";
import { seedMessages } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementMessages() {
  const [threads, setThreads] = useState(seedMessages);
  const [selectedId, setSelectedId] = useState(threads[0]?.id ?? null);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const selected = threads.find((t) => t.id === selectedId) ?? null;

  function openThread(id: string) {
    setSelectedId(id);
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unread: false } : t)),
    );
    setToast(null);
  }

  function sendReply() {
    if (!selected || !draft.trim()) return;
    const text = draft.trim();
    setThreads((prev) =>
      prev.map((t) =>
        t.id === selected.id
          ? {
              ...t,
              preview: text,
              when: "Just now",
              messages: [
                ...t.messages,
                { from: "DIFC Manager", text, at: "Now" },
              ],
            }
          : t,
      ),
    );
    setDraft("");
    setToast("Reply sent (prototype)");
  }

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Messages</h1>
          <p className="mod__sub">
            Discreet threads with members and EAs
          </p>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <ul className="mod__list">
            {threads.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  className={`mod__row${selectedId === t.id ? " mod__row--active" : ""}`}
                  onClick={() => openThread(t.id)}
                >
                  <span className="mod__row-title">{t.member}</span>
                  <span className="mod__row-meta">
                    {t.preview} · {t.when}
                  </span>
                  {t.unread ? (
                    <span className="mod__chip mod__chip--warn">Unread</span>
                  ) : (
                    <span className="mod__chip">Read</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>{selected.member}</h3>
              <ul className="mod__thread">
                {selected.messages.map((m, idx) => (
                  <li key={`${m.at}-${idx}`} className="mod__bubble">
                    <strong>
                      {m.from} · {m.at}
                    </strong>
                    <span>{m.text}</span>
                  </li>
                ))}
              </ul>
              <textarea
                className="mod__search"
                rows={3}
                placeholder="Write a discreet reply…"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                style={{ resize: "vertical", minHeight: "4.5rem" }}
              />
              <div className="mod__detail-actions">
                <button
                  type="button"
                  className="mod__btn mod__btn--primary"
                  disabled={!draft.trim()}
                  onClick={sendReply}
                >
                  Send reply
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select a thread</p>
          )}
        </section>
      </div>
    </div>
  );
}
