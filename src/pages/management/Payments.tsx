import { useState } from "react";
import { seedPayments, type PaymentItem } from "../../data/mockModules";
import "./ModulePage.css";

const next: Record<PaymentItem["status"], PaymentItem["status"] | null> = {
  "Pending approval": "Approved",
  Approved: "Invoiced",
  Invoiced: null,
};

export function ManagementPayments() {
  const [items, setItems] = useState(seedPayments);
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);
  const selected = items.find((i) => i.id === selectedId) ?? null;

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Payments & billing</h1>
          <p className="mod__sub">
            Approvals and invoices — platform records only
          </p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => {
              const id = `pay-${Date.now()}`;
              setItems((p) => [
                {
                  id,
                  member: "New charge",
                  description: "Desk-logged charge",
                  amount: "AED 1,000",
                  status: "Pending approval",
                  due: "Today",
                },
                ...p,
              ]);
              setSelectedId(id);
              setToast("Payment record created");
            }}
          >
            New charge
          </button>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <ul className="mod__list">
            {items.map((i) => (
              <li key={i.id}>
                <button
                  type="button"
                  className={`mod__row${selectedId === i.id ? " mod__row--active" : ""}`}
                  onClick={() => setSelectedId(i.id)}
                >
                  <span className="mod__row-title">{i.description}</span>
                  <span className="mod__row-meta">
                    {i.member} · {i.amount} · due {i.due}
                  </span>
                  <span className="mod__chip mod__chip--warn">{i.status}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>{selected.description}</h3>
              <p>
                {selected.member} · {selected.amount}
              </p>
              <dl>
                <div>
                  <dt>Status</dt>
                  <dd>{selected.status}</dd>
                </div>
                <div>
                  <dt>Due</dt>
                  <dd>{selected.due}</dd>
                </div>
              </dl>
              <div className="mod__detail-actions">
                {next[selected.status] ? (
                  <button
                    type="button"
                    className="mod__btn mod__btn--primary"
                    onClick={() => {
                      const n = next[selected.status];
                      if (!n) return;
                      setItems((p) =>
                        p.map((i) =>
                          i.id === selected.id ? { ...i, status: n } : i,
                        ),
                      );
                      setToast(`Marked ${n}`);
                    }}
                  >
                    Mark {next[selected.status]}
                  </button>
                ) : null}
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => setToast("Invoice PDF queued (prototype)")}
                >
                  Generate invoice
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select a payment</p>
          )}
        </section>
      </div>
    </div>
  );
}
