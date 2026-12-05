import { useState } from "react";
import { seedIntroductions, type Introduction } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementIntroductions() {
  const [items, setItems] = useState(seedIntroductions);
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);
  const selected = items.find((i) => i.id === selectedId) ?? null;

  function patch(id: string, patch: Partial<Introduction>) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Introductions</h1>
          <p className="mod__sub">Warm intros with consent and outcome tracking</p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => {
              const id = `intro-${Date.now()}`;
              setItems((p) => [
                {
                  id,
                  from: "Desk request",
                  to: "Partner TBD",
                  purpose: "New introduction request",
                  consent: "Pending",
                  status: "Open",
                },
                ...p,
              ]);
              setSelectedId(id);
              setToast("Introduction drafted");
            }}
          >
            New introduction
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
                  <span className="mod__row-title">
                    {i.from} → {i.to}
                  </span>
                  <span className="mod__row-meta">{i.purpose}</span>
                  <span className="mod__chip mod__chip--info">
                    {i.consent} · {i.status}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>
                {selected.from} → {selected.to}
              </h3>
              <p>{selected.purpose}</p>
              <dl>
                <div>
                  <dt>Consent</dt>
                  <dd>{selected.consent}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{selected.status}</dd>
                </div>
              </dl>
              <div className="mod__detail-actions">
                <button
                  type="button"
                  className="mod__btn mod__btn--primary"
                  onClick={() => {
                    patch(selected.id, { consent: "Granted" });
                    setToast("Consent marked granted");
                  }}
                >
                  Grant consent
                </button>
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => {
                    patch(selected.id, { status: "Connected" });
                    setToast("Marked connected");
                  }}
                >
                  Mark connected
                </button>
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => {
                    patch(selected.id, { consent: "Declined", status: "Closed" });
                    setToast("Introduction closed");
                  }}
                >
                  Decline / close
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select an introduction</p>
          )}
        </section>
      </div>
    </div>
  );
}
