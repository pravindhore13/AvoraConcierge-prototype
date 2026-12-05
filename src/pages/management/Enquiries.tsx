import { useMemo, useState } from "react";
import { seedEnquiries, type Enquiry } from "../../data/mockModules";
import "./ModulePage.css";

const nextStatus: Record<Enquiry["status"], Enquiry["status"] | null> = {
  New: "Working",
  Working: "Promoted",
  Promoted: "Closed",
  Closed: null,
};

export function ManagementEnquiries() {
  const [items, setItems] = useState(seedEnquiries);
  const [selectedId, setSelectedId] = useState<string | null>(items[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.member.toLowerCase().includes(q) ||
        i.topic.toLowerCase().includes(q),
    );
  }, [items, query]);

  const selected = items.find((i) => i.id === selectedId) ?? null;

  function advance(id: string) {
    setItems((prev) =>
      prev.map((i) => {
        if (i.id !== id) return i;
        const n = nextStatus[i.status];
        return n ? { ...i, status: n } : i;
      }),
    );
    setToast("Enquiry status updated");
  }

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Enquiries</h1>
          <p className="mod__sub">
            Soft asks before they become full arrangements
          </p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => {
              const id = `enq-${Date.now()}`;
              const row: Enquiry = {
                id,
                member: "Walk-in member",
                topic: "New enquiry logged from desk",
                channel: "Call",
                status: "New",
                when: "Just now",
                notes: "Logged via prototype action.",
              };
              setItems((p) => [row, ...p]);
              setSelectedId(id);
              setToast("Enquiry created");
            }}
          >
            Log enquiry
          </button>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <input
            className="mod__search"
            placeholder="Search member or topic…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ul className="mod__list">
            {filtered.map((i) => (
              <li key={i.id}>
                <button
                  type="button"
                  className={`mod__row${selectedId === i.id ? " mod__row--active" : ""}`}
                  onClick={() => {
                    setSelectedId(i.id);
                    setToast(null);
                  }}
                >
                  <span className="mod__row-title">{i.topic}</span>
                  <span className="mod__row-meta">
                    {i.member} · {i.channel} · {i.when}
                  </span>
                  <span className="mod__chip mod__chip--info">{i.status}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>{selected.topic}</h3>
              <p>{selected.member}</p>
              <dl>
                <div>
                  <dt>Channel</dt>
                  <dd>{selected.channel}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{selected.status}</dd>
                </div>
                <div>
                  <dt>Notes</dt>
                  <dd>{selected.notes}</dd>
                </div>
              </dl>
              <div className="mod__detail-actions">
                {nextStatus[selected.status] ? (
                  <button
                    type="button"
                    className="mod__btn mod__btn--primary"
                    onClick={() => advance(selected.id)}
                  >
                    Mark {nextStatus[selected.status]}
                  </button>
                ) : null}
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => setToast("Opened Live queue with enquiry context")}
                >
                  Promote to arrangement
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select an enquiry</p>
          )}
        </section>
      </div>
    </div>
  );
}
