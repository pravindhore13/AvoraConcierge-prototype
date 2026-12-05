import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { seedMembers } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementMembers() {
  const [params] = useSearchParams();
  const filter = params.get("filter");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(seedMembers[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = seedMembers;
    if (filter === "recent") {
      list = list.filter(
        (m) => m.joined.includes("day") || m.joined.includes("week"),
      );
    }
    if (filter === "renewals") {
      list = list.filter((m) => m.tier === "Gold" || m.tier === "Platinum");
    }
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((m) => m.name.toLowerCase().includes(q));
  }, [query, filter]);

  const selected = seedMembers.find((m) => m.id === selectedId) ?? null;

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Members</h1>
          <p className="mod__sub">
            Directory across 10K+ members — prototype sample
            {filter === "recent" ? " · showing recent joiners" : ""}
            {filter === "renewals" ? " · renewals filter" : ""}
          </p>
        </div>
        <div className="mod__actions">
          <Link to="/management/member-assist" className="mod__btn mod__btn--primary">
            Open in Member assist
          </Link>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <input
            className="mod__search"
            placeholder="Search members…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ul className="mod__list">
            {filtered.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  className={`mod__row${selectedId === m.id ? " mod__row--active" : ""}`}
                  onClick={() => setSelectedId(m.id)}
                >
                  <span className="mod__row-title">{m.name}</span>
                  <span className="mod__row-meta">
                    {m.tier} · {m.status} · {m.joined}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>{selected.name}</h3>
              {selected.arabic ? <p>{selected.arabic}</p> : null}
              <dl>
                <div>
                  <dt>Tier</dt>
                  <dd>{selected.tier}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{selected.status}</dd>
                </div>
                <div>
                  <dt>EA</dt>
                  <dd>{selected.ea}</dd>
                </div>
                <div>
                  <dt>Tastes</dt>
                  <dd>{selected.tastes}</dd>
                </div>
              </dl>
              <div className="mod__detail-actions">
                <Link
                  to="/management/member-assist"
                  className="mod__btn mod__btn--primary"
                >
                  Assist on call
                </Link>
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => setToast(`Flagged ${selected.name} for follow-up`)}
                >
                  Flag follow-up
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select a member</p>
          )}
        </section>
      </div>
    </div>
  );
}
