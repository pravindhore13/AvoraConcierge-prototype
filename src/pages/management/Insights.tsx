import { useState } from "react";
import {
  avgRequestsTrend,
  peakHours,
} from "../../data/mockOverview";
import { seedInsightCategories } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementInsights() {
  const [toast, setToast] = useState<string | null>(null);
  const peak = Math.max(...avgRequestsTrend.map((p) => p.value), 1);
  const hourPeak = Math.max(...peakHours.map((p) => p.value), 1);
  const catPeak = Math.max(...seedInsightCategories.map((p) => p.value), 1);

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Insights</h1>
          <p className="mod__sub">
            Volume, category mix, gold/polo demand, and peak hours
          </p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => setToast("Insight pack exported (prototype)")}
          >
            Export pack
          </button>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <h2 className="mod__panel-title">Requests by category</h2>
          <div className="mod__bars">
            {seedInsightCategories.map((c) => (
              <button
                key={c.label}
                type="button"
                className="mod__bars-row"
                style={{
                  width: "100%",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  padding: 0,
                }}
                onClick={() => setToast(`Filtered Live queue by ${c.label}`)}
              >
                <span>{c.label}</span>
                <div className="mod__bars-track">
                  <div
                    className="mod__bars-fill"
                    style={{ width: `${(c.value / catPeak) * 100}%` }}
                  />
                </div>
                <span>{c.value}%</span>
              </button>
            ))}
          </div>
        </section>
        <section className="mod__panel">
          <h2 className="mod__panel-title">7-day volume</h2>
          <div className="mod__bars">
            {avgRequestsTrend.map((d) => (
              <div key={d.label} className="mod__bars-row">
                <span>{d.label}</span>
                <div className="mod__bars-track">
                  <div
                    className="mod__bars-fill"
                    style={{ width: `${(d.value / peak) * 100}%` }}
                  />
                </div>
                <span>{d.value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="mod__panel">
        <h2 className="mod__panel-title">Peak hours (click a slot)</h2>
        <div className="mod__bars">
          {peakHours.map((h) => (
            <button
              key={h.label}
              type="button"
              className="mod__bars-row"
              style={{
                width: "100%",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                padding: 0,
              }}
              onClick={() =>
                setToast(`Staffing hint: ${h.label}:00 — ${h.value} requests`)
              }
            >
              <span>{h.label}:00</span>
              <div className="mod__bars-track">
                <div
                  className="mod__bars-fill"
                  style={{ width: `${(h.value / hourPeak) * 100}%` }}
                />
              </div>
              <span>{h.value}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
