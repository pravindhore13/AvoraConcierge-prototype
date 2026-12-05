import { useState } from "react";
import { seedVendors, type Vendor } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementVendors() {
  const [vendors, setVendors] = useState(seedVendors);
  const [selectedId, setSelectedId] = useState(vendors[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);
  const selected = vendors.find((v) => v.id === selectedId) ?? null;

  function setStatus(id: string, status: Vendor["status"]) {
    setVendors((p) => p.map((v) => (v.id === id ? { ...v, status } : v)));
    setToast(`Vendor marked ${status}`);
  }

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Vendors</h1>
          <p className="mod__sub">
            Vetted partners — rates, notes, performance
          </p>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <ul className="mod__list">
            {vendors.map((v) => (
              <li key={v.id}>
                <button
                  type="button"
                  className={`mod__row${selectedId === v.id ? " mod__row--active" : ""}`}
                  onClick={() => setSelectedId(v.id)}
                >
                  <span className="mod__row-title">{v.name}</span>
                  <span className="mod__row-meta">
                    {v.category} · ★ {v.rating} · {v.sla}
                  </span>
                  <span className="mod__chip mod__chip--info">{v.status}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>{selected.name}</h3>
              <p>{selected.category}</p>
              <dl>
                <div>
                  <dt>Rating</dt>
                  <dd>★ {selected.rating}</dd>
                </div>
                <div>
                  <dt>SLA</dt>
                  <dd>{selected.sla}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>{selected.contact}</dd>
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
                  onClick={() => setStatus(selected.id, "Preferred")}
                >
                  Mark preferred
                </button>
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => setStatus(selected.id, "Review")}
                >
                  Send to review
                </button>
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => setToast(`Dispatch note sent to ${selected.name}`)}
                >
                  Dispatch job
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select a vendor</p>
          )}
        </section>
      </div>
    </div>
  );
}
