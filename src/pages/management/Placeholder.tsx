import { Link, useLocation } from "react-router-dom";
import { findNavItem } from "../../data/managementNav";
import "./Placeholder.css";

export function ManagementPlaceholder() {
  const { pathname } = useLocation();
  const item = findNavItem(pathname);

  const title = item?.label ?? "Workspace";
  const description =
    item?.description ??
    "This module is part of the DIFC management workspace roadmap.";

  return (
    <div className="placeholder fade-in-up">
      <p className="placeholder__eyebrow">Coming in workspace</p>
      <h1 className="placeholder__title">{title}</h1>
      <p className="placeholder__copy">{description}</p>
      <p className="placeholder__note">
        Visible in the menu for stakeholder demos. Live fulfillment today runs
        from the queue.
      </p>
      <Link to="/management" className="placeholder__cta">
        Open Live queue
      </Link>
    </div>
  );
}
