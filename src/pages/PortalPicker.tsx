import { Link } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import "./PortalPicker.css";

export function PortalPicker() {
  return (
    <div className="picker">
      <div className="picker__inner fade-in-up">
        <BrandLogo to="" size="lg" className="picker__logo" />
        <p className="picker__eyebrow">Concierge</p>
        <h1 className="picker__title">Choose your portal</h1>
        <p className="picker__sub">
          Prototype for DIFC C-suite members and the managers who arrange for
          them.
        </p>
        <div className="picker__cards">
          <Link to="/member" className="picker__card">
            <span className="picker__card-label">Member</span>
            <strong className="picker__card-title">Classic butler</strong>
            <span className="picker__card-copy">
              White DIFC-aligned portal — greeting, Avora AI, Today / Past.
            </span>
          </Link>
          <Link to="/member-studio" className="picker__card">
            <span className="picker__card-label">Member Studio</span>
            <strong className="picker__card-title">Interactive explore</strong>
            <span className="picker__card-copy">
              Mood colors, flip cards, orbit timeline, live event chat — new
              design playground.
            </span>
          </Link>
          <Link to="/management" className="picker__card">
            <span className="picker__card-label">Management</span>
            <strong className="picker__card-title">DIFC ops queue</strong>
            <span className="picker__card-copy">
              Receive member intents, read preference hints, and move requests
              to Confirmed.
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
