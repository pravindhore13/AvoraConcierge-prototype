import { memberProfile } from "../data/mockMember";
import "./UpcomingStrip.css";

const typeLabel = {
  business: "Business meet",
  leader: "Leader talk",
  family: "Family",
  lifestyle: "Lifestyle",
} as const;

export function UpcomingStrip() {
  return (
    <section className="upcoming fade-in-up stagger-3">
      <h2 className="section-title">Upcoming for you</h2>
      <p className="section-sub">
        Business meets, leader talks, and holds on your calendar
      </p>
      <ul className="upcoming__list">
        {memberProfile.upcoming.map((item) => (
          <li key={item.id} className="upcoming__item">
            <div className="upcoming__meta">
              <span className="upcoming__type">{typeLabel[item.type]}</span>
              <span className="upcoming__when">{item.when}</span>
            </div>
            <strong className="upcoming__title">{item.title}</strong>
            <span className="upcoming__where">{item.where}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
