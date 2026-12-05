import { useState } from "react";
import { seedOnboarding } from "../../data/mockModules";
import "./ModulePage.css";

export function ManagementOnboarding() {
  const [cases, setCases] = useState(seedOnboarding);
  const [selectedId, setSelectedId] = useState(cases[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);
  const selected = cases.find((c) => c.id === selectedId) ?? null;

  function bumpProgress(id: string) {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const progress = Math.min(100, c.progress + 20);
        const step =
          progress >= 100
            ? "Complete"
            : progress >= 80
              ? "Welcome pack"
              : progress >= 60
                ? "EA link"
                : "Preferences intake";
        return { ...c, progress, step };
      }),
    );
    setToast("Onboarding step advanced");
  }

  return (
    <div className="mod fade-in-up">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Onboarding</h1>
          <p className="mod__sub">
            Bring new DIFC members into Avora — prefs, EA, welcome pack
          </p>
        </div>
        <div className="mod__actions">
          <button
            type="button"
            className="mod__btn mod__btn--primary"
            onClick={() => {
              const id = `ob-${Date.now()}`;
              setCases((p) => [
                {
                  id,
                  name: "New member intake",
                  step: "Preferences intake",
                  progress: 10,
                  owner: "Sara M.",
                  due: "Today",
                },
                ...p,
              ]);
              setSelectedId(id);
              setToast("Onboarding case created");
            }}
          >
            Start case
          </button>
        </div>
      </header>
      {toast ? <p className="mod__toast fade-in">{toast}</p> : null}
      <div className="mod__split">
        <section className="mod__panel">
          <ul className="mod__list">
            {cases.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={`mod__row${selectedId === c.id ? " mod__row--active" : ""}`}
                  onClick={() => setSelectedId(c.id)}
                >
                  <span className="mod__row-title">{c.name}</span>
                  <span className="mod__row-meta">
                    {c.step} · {c.owner} · due {c.due}
                  </span>
                  <div className="mod__progress">
                    <i style={{ width: `${c.progress}%` }} />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="mod__panel mod__detail">
          {selected ? (
            <>
              <h3>{selected.name}</h3>
              <p>
                {selected.step} · {selected.progress}%
              </p>
              <div className="mod__progress">
                <i style={{ width: `${selected.progress}%` }} />
              </div>
              <dl>
                <div>
                  <dt>Owner</dt>
                  <dd>{selected.owner}</dd>
                </div>
                <div>
                  <dt>Due</dt>
                  <dd>{selected.due}</dd>
                </div>
              </dl>
              <div className="mod__detail-actions">
                <button
                  type="button"
                  className="mod__btn mod__btn--primary"
                  disabled={selected.progress >= 100}
                  onClick={() => bumpProgress(selected.id)}
                >
                  Complete next step
                </button>
                <button
                  type="button"
                  className="mod__btn"
                  onClick={() => setToast("Welcome pack queued")}
                >
                  Send welcome pack
                </button>
              </div>
            </>
          ) : (
            <p className="mod__detail-empty">Select a case</p>
          )}
        </section>
      </div>
    </div>
  );
}
