import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { isNavItemActive, managementNav } from "../data/managementNav";
import "./PortalLayout.css";
import "./ManagementLayout.css";

export function ManagementLayout() {
  const { pathname } = useLocation();

  return (
    <div className="mgmt">
      <aside className="mgmt__sidebar">
        <div className="mgmt__sidebar-top">
          <BrandLogo to="/" size="md" className="mgmt__brand" />
          <p className="mgmt__tenant">DIFC Manager Console</p>
        </div>

        <nav className="mgmt__nav" aria-label="Management">
          {managementNav.map((group) => (
            <div key={group.id} className="mgmt__group">
              <p className="mgmt__group-label">{group.label}</p>
              <ul className="mgmt__list">
                {group.items.map((item) => {
                  const active = isNavItemActive(pathname, item);
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === "/management"}
                        className={() =>
                          `mgmt__link${active ? " mgmt__link--active" : ""}`
                        }
                      >
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mgmt__sidebar-foot">
          <Link to="/member" className="mgmt__member-link">
            Member view
          </Link>
        </div>
      </aside>

      <div className="mgmt__body">
        <header className="mgmt__topbar">
          <div className="mgmt__topbar-inner">
            <p className="mgmt__shift">Desk · Prototype shift</p>
            <Link to="/" className="mgmt__home">
              Portals
            </Link>
          </div>
        </header>
        <main className="mgmt__main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
