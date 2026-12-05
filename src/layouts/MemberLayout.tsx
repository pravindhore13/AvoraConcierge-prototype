import { Link, NavLink, Outlet } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { memberProfile } from "../data/mockMember";
import "./PortalLayout.css";

export function MemberLayout() {
  return (
    <div className="portal portal--member">
      <header className="portal__bar">
        <div className="portal__bar-inner">
          <BrandLogo to="/" size="md" className="portal__brand" />
          <nav className="portal__nav">
            <NavLink to="/member" end>
              Home
            </NavLink>
            <span className="portal__role">{memberProfile.role}</span>
          </nav>
          <Link to="/member-studio" className="portal__switch">
            Studio
          </Link>
          <Link to="/management" className="portal__switch">
            Management
          </Link>
        </div>
      </header>
      <main className="portal__main">
        <Outlet />
      </main>
    </div>
  );
}
