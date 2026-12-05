import { Link } from "react-router-dom";
import type { ServiceRequest } from "../store/RequestStore";
import { RequestStatusChip } from "./RequestStatusChip";
import "./QueueRow.css";

function relativeTime(iso: string): string {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 48) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

export function QueueRow({ request }: { request: ServiceRequest }) {
  return (
    <Link to={`/management/requests/${request.id}`} className="queue-row">
      <div className="queue-row__main">
        <div className="queue-row__top">
          <span className="queue-row__member">{request.memberName}</span>
          <RequestStatusChip status={request.status} />
        </div>
        <p className="queue-row__intent">{request.intent}</p>
      </div>
      <time className="queue-row__time" dateTime={request.createdAt}>
        {relativeTime(request.createdAt)}
      </time>
    </Link>
  );
}
