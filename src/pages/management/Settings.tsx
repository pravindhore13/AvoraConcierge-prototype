import { useState } from "react";
import { seedSettings } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementSettings() {
  const [notifications, setNotifications] = useState(
    seedSettings.notifications,
  );
  const [discretion, setDiscretion] = useState(
    seedSettings.discretionDefault,
  );
  const [categories, setCategories] = useState(seedSettings.categories);
  const [newCat, setNewCat] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Settings</h1>
          <p className="mod__sub">
            Teams, roles, categories, notifications, DIFC tenant
          </p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => setToast("Settings saved (prototype)")}
          >
            Save changes
          </button>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__settings-grid">
        <section className="mod__panel">
          <h2 className="mod__panel-title">Tenant</h2>
          <dl className="mod__detail">
            <div>
              <dt>Name</dt>
              <dd>{seedSettings.tenant}</dd>
            </div>
            <div>
              <dt>Timezone</dt>
              <dd>{seedSettings.timezone}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{seedSettings.languages}</dd>
            </div>
          </dl>
          <div className="mod__toggle">
            <span>Email / in-app notifications</span>
            <button
              type="button"
              className={`mod__btn${notifications ? " mod__btn--primary" : ""}`}
              onClick={() => setNotifications((v) => !v)}
            >
              {notifications ? "On" : "Off"}
            </button>
          </div>
          <div className="mod__toggle">
            <span>Discretion default (no public photos)</span>
            <button
              type="button"
              className={`mod__btn${discretion ? " mod__btn--primary" : ""}`}
              onClick={() => setDiscretion((v) => !v)}
            >
              {discretion ? "On" : "Off"}
            </button>
          </div>
        </section>

        <section className="mod__panel">
          <h2 className="mod__panel-title">Team</h2>
          <ul className="mod__list">
            {seedSettings.team.map((t) => (
              <li key={t.name}>
                <button
                  type="button"
                  className="mod__row"
                  onClick={() => setToast(`Opened role editor for ${t.name}`)}
                >
                  <span className="mod__row-title">{t.name}</span>
                  <span className="mod__row-meta">{t.role}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="mod__panel" style={{ gridColumn: "1 / -1" }}>
          <h2 className="mod__panel-title">Service categories</h2>
          <ul className="mod__list" style={{ marginBottom: "0.75rem" }}>
            {categories.map((c) => (
              <li key={c}>
                <div
                  className="mod__row"
                  style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
                >
                  <span className="mod__row-title">{c}</span>
                  <button
                    type="button"
                    className="mod__btn"
                    onClick={() => {
                      setCategories((prev) => prev.filter((x) => x !== c));
                      setToast(`Removed ${c}`);
                    }}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <input
              className="mod__search"
              style={{ marginBottom: 0 }}
              placeholder="Add category…"
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
            />
            <button
              type="button"
              className="mod__btn mod__btn--primary"
              disabled={!newCat.trim()}
              onClick={() => {
                setCategories((p) => [...p, newCat.trim()]);
                setNewCat("");
                setToast("Category added");
              }}
            >
              Add
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
