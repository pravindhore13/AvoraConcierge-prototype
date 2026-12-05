import { Link } from "react-router-dom";
import { EventGallery } from "../../components/EventGallery";
import {
  avgRequestsTrend,
  overviewKpis,
  peakHours,
  recentJoiners,
  requestsByCategory,
  slaBreaches,
  slaHealthSeries,
  topRequesters,
  upcomingRenewals,
  urgentItems,
} from "../../data/mockOverview";
import { useRequestStore } from "../../store/RequestStore";
import "./Overview.css";

function BarChart({
  points,
  max,
}: {
  points: { label: string; value: number }[];
  max?: number;
}) {
  const peak = max ?? Math.max(...points.map((p) => p.value), 1);
  return (
    <div className="chart-bars" role="img" aria-label="Bar chart">
      {points.map((p) => (
        <div key={p.label} className="chart-bars__col">
          <div className="chart-bars__track">
            <div
              className="chart-bars__fill"
              style={{ height: `${(p.value / peak) * 100}%` }}
              title={`${p.label}: ${p.value}`}
            />
          </div>
          <span className="chart-bars__label">{p.label}</span>
        </div>
      ))}
    </div>
  );
}

function HorizonBars({
  points,
}: {
  points: { label: string; value: number }[];
}) {
  const peak = Math.max(...points.map((p) => p.value), 1);
  return (
    <ul className="chart-horizon">
      {points.map((p) => (
        <li key={p.label}>
          <span className="chart-horizon__label">{p.label}</span>
          <div className="chart-horizon__track">
            <div
              className="chart-horizon__fill"
              style={{ width: `${(p.value / peak) * 100}%` }}
            />
          </div>
          <span className="chart-horizon__val">{p.value}%</span>
        </li>
      ))}
    </ul>
  );
}

function SlaStack({
  points,
}: {
  points: { label: string; onTime: number; breached: number }[];
}) {
  return (
    <div className="chart-bars chart-bars--sla" role="img" aria-label="SLA chart">
      {points.map((p) => (
        <div key={p.label} className="chart-bars__col">
          <div className="chart-bars__track chart-bars__track--stack">
            <div
              className="chart-bars__fill chart-bars__fill--ok"
              style={{ height: `${p.onTime}%` }}
              title={`On time ${p.onTime}%`}
            />
            <div
              className="chart-bars__fill chart-bars__fill--bad"
              style={{ height: `${p.breached}%` }}
              title={`Breached ${p.breached}%`}
            />
          </div>
          <span className="chart-bars__label">{p.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ManagementOverview() {
  const { requests } = useRequestStore();
  const openCount = requests.filter((r) => r.status !== "Confirmed").length;

  const cards = [
    {
      key: "urgent",
      label: "Urgent",
      value: String(urgentItems.length),
      hint: "Needs action now",
      tone: "urgent" as const,
    },
    {
      key: "sla",
      label: "SLA breaches",
      value: String(slaBreaches.length),
      hint: "Past response target",
      tone: "sla" as const,
    },
    {
      key: "open",
      label: "Open queue",
      value: String(openCount),
      hint: "Active arrangements",
      tone: "plain" as const,
    },
    {
      key: "avg",
      label: "Avg response",
      value: overviewKpis.avgResponse,
      hint: "First reply median",
      tone: "plain" as const,
    },
    {
      key: "today",
      label: "Requests today",
      value: String(overviewKpis.requestsToday),
      hint: "Across 10K+ members",
      tone: "plain" as const,
    },
    {
      key: "renew",
      label: "Renewals due",
      value: String(overviewKpis.renewalsDue),
      hint: "This month",
      tone: "plain" as const,
    },
  ];

  return (
    <div className="overview fade-in-up">
      <header className="overview__header">
        <div>
          <h1 className="overview__title">Overview</h1>
          <p className="overview__sub">
            Desk health across {overviewKpis.membersTotal} members — analytics
            first; call flow lives in Member assist
          </p>
        </div>
        <div className="overview__header-actions">
          <Link to="/management/member-assist" className="overview__assist-link">
            Member assist
          </Link>
          <Link to="/management" className="overview__queue-link">
            Live queue
          </Link>
        </div>
      </header>

      <div className="overview__kpis">
        {cards.map((c) => (
          <div
            key={c.key}
            className={`overview__kpi${
              c.tone !== "plain" ? ` overview__kpi--${c.tone}` : ""
            }`}
          >
            <span className="overview__kpi-label">{c.label}</span>
            <strong className="overview__kpi-value">{c.value}</strong>
            <span className="overview__kpi-hint">{c.hint}</span>
          </div>
        ))}
      </div>

      <div className="overview__layout">
        <div className="overview__main">
          <section className="overview__panel">
            <div className="overview__panel-head">
              <h2>Top requesters</h2>
              <span className="overview__muted">This month</span>
            </div>
            <ul className="overview__requesters">
              {topRequesters.map((r, i) => (
                <li key={r.id}>
                  <span className="overview__rank">{i + 1}</span>
                  <div className="overview__req-main">
                    <strong>{r.name}</strong>
                    <span>{r.lastAsk}</span>
                  </div>
                  <span className="overview__req-count">{r.count}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="overview__graphs">
            <section className="overview__panel overview__graph">
              <div className="overview__panel-head">
                <h2>Average requests</h2>
                <span className="overview__muted">7-day trend</span>
              </div>
              <BarChart points={avgRequestsTrend} />
            </section>

            <section className="overview__panel overview__graph">
              <div className="overview__panel-head">
                <h2>By category</h2>
                <span className="overview__muted">Share of volume</span>
              </div>
              <HorizonBars points={requestsByCategory} />
            </section>

            <section className="overview__panel overview__graph">
              <div className="overview__panel-head">
                <h2>SLA health</h2>
                <span className="overview__muted">On-time vs breach</span>
              </div>
              <SlaStack points={slaHealthSeries} />
              <div className="overview__legend">
                <span className="overview__legend-ok">On time</span>
                <span className="overview__legend-bad">Breached</span>
              </div>
            </section>

            <section className="overview__panel overview__graph">
              <div className="overview__panel-head">
                <h2>Peak hours</h2>
                <span className="overview__muted">Request volume</span>
              </div>
              <BarChart points={peakHours} />
            </section>
          </div>
        </div>

        <aside className="overview__rail" aria-label="Members at a glance">
          <div className="overview__rail-sticky">
            <section className="overview__rail-block">
              <div className="overview__rail-head">
                <h2>Recently joined</h2>
                <span className="overview__rail-count">
                  {overviewKpis.joinedThisMonth} this month
                </span>
              </div>
              <ul className="overview__peek-list">
                {recentJoiners.map((m) => (
                  <li key={m.id}>
                    <strong>{m.name}</strong>
                    <span>
                      {m.joined} · {m.tier}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                to="/management/members?filter=recent"
                className="overview__view-more"
              >
                View more
              </Link>
            </section>

            <section className="overview__rail-block">
              <div className="overview__rail-head">
                <h2>Upcoming renewals</h2>
                <span className="overview__rail-count">
                  {overviewKpis.renewalsDue} due
                </span>
              </div>
              <ul className="overview__peek-list">
                {upcomingRenewals.map((m) => (
                  <li key={m.id}>
                    <strong>{m.name}</strong>
                    <span>
                      {m.renewDate} · {m.daysLeft}d · {m.tier}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                to="/management/payment-history"
                className="overview__view-more"
              >
                View more
              </Link>
            </section>
          </div>
        </aside>
      </div>

      <div className="overview__events">
        <EventGallery
          variant="management"
          source="foryou"
          title="For you · desk recommendations"
          subtitle="Pictorial sports & concerts matched to top members — expand for venue, access, hospitality"
        />
        <EventGallery
          variant="management"
          source="all"
          title="Sports & live experiences"
          subtitle="Full catalogue — Hold seat or Draft invite from expanded details"
        />
      </div>
    </div>
  );
}
