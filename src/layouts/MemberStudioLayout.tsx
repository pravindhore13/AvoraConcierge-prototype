import { Link, Outlet } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { memberProfile } from "../data/mockMember";
import "./MemberStudioLayout.css";

export function MemberStudioLayout() {
  return (
    <div className="studio-shell">
      <header className="studio-shell__bar">
        <div className="studio-shell__bar-inner">
          <div className="studio-shell__brand">
            <BrandLogo to="/" size="md" />
            <span className="studio-shell__brand-tag">Studio</span>
          </div>
          <p className="studio-shell__role">{memberProfile.fullName}</p>
          <div className="studio-shell__links">
            <Link to="/member">Classic member</Link>
            <Link to="/management">Management</Link>
          </div>
        </div>
      </header>
      <main className="studio-shell__main">
        <Outlet />
      </main>
    </div>
  );
}
