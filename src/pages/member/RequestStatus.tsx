import { Link, useParams } from "react-router-dom";
import { RequestStatusChip } from "../../components/RequestStatusChip";
import type { RequestStatus as Status } from "../../store/RequestStore";
import { useRequestStore } from "../../store/RequestStore";
import "./RequestStatus.css";

const steps: Status[] = ["Received", "Arranging", "Confirmed"];

export function MemberRequestStatus() {
  const { id } = useParams();
  const { getById } = useRequestStore();
  const request = id ? getById(id) : undefined;

  if (!request) {
    return (
      <div className="req-status">
        <p>This arrangement was not found.</p>
        <Link to="/member" className="req-status__back">
          Back home
        </Link>
      </div>
    );
  }

  const currentIndex = steps.indexOf(request.status);

  return (
    <div className="req-status fade-in-up">
      <Link to="/member" className="req-status__back">
        ← Home
      </Link>
      <p className="req-status__eyebrow">Your arrangement</p>
      <h1 className="req-status__title">{request.intent}</h1>
      <div className="req-status__chip">
        <RequestStatusChip status={request.status} />
      </div>
      <p className="req-status__copy">
        {request.status === "Confirmed"
          ? "Confirmed. Details will appear in your itinerary."
          : "We're on it. Your DIFC manager will confirm shortly."}
      </p>

      <ol className="req-status__trail">
        {steps.map((step, i) => (
          <li
            key={step}
            className={`req-status__step ${
              i <= currentIndex ? "req-status__step--done" : ""
            }`}
          >
            <span className="req-status__dot" />
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
