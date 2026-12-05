import { useState } from "react";
import { seedManagerScores, seedSlaRows } from "../../data/mockModules";
import "./ModulePage.css";

function chipClass(status: string) {
  if (status === "On track") return "mod__chip--ok";
  if (status === "At risk") return "mod__chip--warn";
  return "mod__chip--bad";
}

export function ManagementSla() {
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">SLA & quality</h1>
          <p className="mod__sub">
            Response times, reopen risk, and manager scorecards
          </p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => setToast("Quality digest emailed to leads (prototype)")}
          >
            Send digest
          </button>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <h2 className="mod__panel-title">SLA metrics</h2>
          <table className="mod__table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Target</th>
                <th>Actual</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {seedSlaRows.map((r) => (
                <tr
                  key={r.id}
                  style={{ cursor: "pointer" }}
                  onClick={() => setToast(`Opened drill-down for ${r.metric}`)}
                >
                  <td>{r.metric}</td>
                  <td>{r.target}</td>
                  <td>{r.actual}</td>
                  <td>
                    <span className={`mod__chip ${chipClass(r.status)}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="mod__panel">
          <h2 className="mod__panel-title">Manager scorecards</h2>
          <ul className="mod__list">
            {seedManagerScores.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  className="mod__row"
                  onClick={() => setToast(`Opened scorecard for ${m.name}`)}
                >
                  <span className="mod__row-title">{m.name}</span>
                  <span className="mod__row-meta">
                    {m.handled} handled · avg {m.avgResponse} · NPS {m.nps}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
