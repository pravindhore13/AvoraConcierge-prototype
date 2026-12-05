import { useMemo, useState } from "react";
import { seedPaymentHistory } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementPaymentHistory() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(seedPaymentHistory[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);
  const selected =
    seedPaymentHistory.find((i) => i.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return seedPaymentHistory;
    return seedPaymentHistory.filter(
      (i) =>
        i.member.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Payment history</h1>
          <p className="mod__sub">
            Settled charges, refunds, and statements
          </p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => setToast("Statement export queued (prototype)")}
          >
            Export statement
          </button>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <input
            className="mod__search"
            placeholder="Search history…"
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
                  <span className="mod__row-title">{i.description}</span>
                  <span className="mod__row-meta">
                    {i.member} · {i.amount} · {i.settled}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>{selected.description}</h3>
              <p>{selected.member}</p>
              <dl>
                <div>
                  <dt>Amount</dt>
                  <dd>{selected.amount}</dd>
                </div>
                <div>
                  <dt>Settled</dt>
                  <dd>{selected.settled}</dd>
                </div>
                <div>
                  <dt>Method</dt>
                  <dd>{selected.method}</dd>
                </div>
              </dl>
              <div className="mod__detail-actions">
                <button
                  type="button"
                  className="mod__btn mod__btn--primary"
                  onClick={() => setToast("Receipt downloaded (prototype)")}
                >
                  Download receipt
                </button>
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => setToast("Refund workflow opened (prototype)")}
                >
                  Start refund
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select a settlement</p>
          )}
        </section>
      </div>
    </div>
  );
}
