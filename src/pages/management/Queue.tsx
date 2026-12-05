import { QueueRow } from "../../components/QueueRow";
import { useRequestStore } from "../../store/RequestStore";
import "./Queue.css";

export function ManagementQueue() {
  const { requests } = useRequestStore();
  const open = requests.filter((r) => r.status !== "Confirmed").length;

  return (
    <div className="queue fade-in-up">
      <header className="queue__head">
        <div>
          <h1 className="queue__title">Request queue</h1>
          <p className="queue__sub">
            {requests.length} total · {open} open · newest first
          </p>
        </div>
      </header>
      <div className="queue__list">
        {requests.map((request) => (
          <QueueRow key={request.id} request={request} />
        ))}
      </div>
    </div>
  );
}
