import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { seedArrangements, type ArrangementRecord } from "../../data/mockModules";
import "./ModulePage.css";

const flow: ArrangementRecord["status"][] = [
  "Received",
  "Arranging",
  "Confirmed",
];

export function ManagementArrangements() {
  const [items, setItems] = useState(seedArrangements);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);
  const selected = items.find((i) => i.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.member.toLowerCase().includes(q) ||
        i.intent.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q),
    );
  }, [items, query]);

  function advance(id: string) {
    setItems((prev) =>
      prev.map((i) => {
        if (i.id !== id) return i;
        const idx = flow.indexOf(i.status as (typeof flow)[number]);
        if (idx < 0 || idx >= flow.length - 1) return i;
        return { ...i, status: flow[idx + 1] };
      }),
    );
    setToast("Arrangement status updated");
  }

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Arrangements</h1>
          <p className="mod__sub">
            Searchable fulfillment history beyond the live queue
          </p>
        </div>
        <div className="mod__actions">
          <Link to="/management" className="mod__btn mod__btn--primary">
            Open Live queue
          </Link>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <input
            className="mod__search"
            placeholder="Search arrangements…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ul className="mod__list">
            {filtered.map((i) => (
              <li key={i.id}>
                <button
                  type="button"
                  className={`mod__row${selectedId === i.id ? " mod__row--active" : ""}`}
                  onClick={() => setSelectedId(i.id)}
                >
                  <span className="mod__row-title">{i.intent}</span>
                  <span className="mod__row-meta">
                    {i.member} · {i.category} · {i.when}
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
              <h3>{selected.intent}</h3>
              <p>{selected.member}</p>
              <dl>
                <div>
                  <dt>Category</dt>
                  <dd>{selected.category}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{selected.status}</dd>
                </div>
                <div>
                  <dt>When</dt>
                  <dd>{selected.when}</dd>
                </div>
              </dl>
              <div className="mod__detail-actions">
                {selected.status !== "Confirmed" &&
                selected.status !== "Cancelled" ? (
                  <button
                    type="button"
                    className="mod__btn mod__btn--primary"
                    onClick={() => advance(selected.id)}
                  >
                    Advance status
                  </button>
                ) : null}
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => {
                    setItems((p) =>
                      p.map((i) =>
                        i.id === selected.id
                          ? { ...i, status: "Cancelled" }
                          : i,
                      ),
                    );
                    setToast("Arrangement cancelled");
                  }}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select an arrangement</p>
          )}
        </section>
      </div>
    </div>
  );
}
