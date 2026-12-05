import type { RequestStatus } from "../store/RequestStore";
import "./RequestStatusChip.css";

const labels: Record<RequestStatus, string> = {
  Received: "Received",
  Arranging: "Arranging",
  Confirmed: "Confirmed",
};

export function RequestStatusChip({ status }: { status: RequestStatus }) {
  return (
    <span className={`status-chip status-chip--${status.toLowerCase()}`}>
      {labels[status]}
    </span>
  );
}
