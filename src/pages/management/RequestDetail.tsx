import { Link, useParams } from "react-router-dom";
import { RequestStatusChip } from "../../components/RequestStatusChip";
import { memberProfile } from "../../data/mockMember";
import {
  useRequestStore,
  type RequestStatus,
} from "../../store/RequestStore";
import "./RequestDetail.css";

const nextStatus: Record<RequestStatus, RequestStatus | null> = {
  Received: "Arranging",
  Arranging: "Confirmed",
  Confirmed: null,
};

export function ManagementRequestDetail() {
  const { id } = useParams();
  const { getById, setStatus } = useRequestStore();
  const request = id ? getById(id) : undefined;
  const advance = request ? nextStatus[request.status] : null;

  if (!request) {
    return (
      <div className="detail">
        <p>Request not found.</p>
        <Link to="/management">Back to queue</Link>
      </div>
    );
  }

  return (
    <div className="detail fade-in-up">
      <Link to="/management" className="detail__back">
        ← Queue
      </Link>

      <div className="detail__grid">
        <section className="detail__panel">
          <p className="detail__eyebrow">Member intent</p>
          <h1 className="detail__title">{request.intent}</h1>
          <div className="detail__meta">
            <span>{request.memberName}</span>
            <RequestStatusChip status={request.status} />
          </div>
          <p className="detail__time">
            Received {new Date(request.createdAt).toLocaleString()}
          </p>

          <div className="detail__actions">
            {advance ? (
              <button
                type="button"
                className="detail__primary"
                onClick={() => setStatus(request.id, advance)}
              >
                Mark as {advance}
              </button>
            ) : (
              <p className="detail__done">Fulfilled — member can see Confirmed.</p>
            )}
            {request.status !== "Received" ? (
              <button
                type="button"
                className="detail__secondary"
                onClick={() => setStatus(request.id, "Received")}
              >
                Reset to Received
              </button>
            ) : null}
          </div>
        </section>

        <aside className="detail__snapshot">
          <p className="detail__eyebrow">Member snapshot</p>
          <h2 className="detail__snapshot-name">{memberProfile.fullName}</h2>
          <p className="detail__snapshot-ar">{memberProfile.arabicName}</p>
          <p className="detail__snapshot-role">{memberProfile.role}</p>

          <h3 className="detail__section-label">Taste hints</h3>
          <ul className="detail__tags">
            {memberProfile.tastes.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <h3 className="detail__section-label">Preferences</h3>
          <ul className="detail__prefs">
            {memberProfile.preferences.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <h3 className="detail__section-label">Recent history</h3>
          <ul className="detail__history">
            {memberProfile.history.map((h) => (
              <li key={h.id}>
                <strong>{h.label}</strong>
                <span>{h.when}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
