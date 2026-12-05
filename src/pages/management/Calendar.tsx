import { EventGallery } from "../../components/EventGallery";
import "./ModulePage.css";
import "./CalendarEvents.css";

export function ManagementCalendar() {
  return (
    <div className="mod fade-in-up cal-events">
      <header className="mod__header">
        <div>
          <h1 className="mod__title">Calendar & events</h1>
          <p className="mod__sub">
            Sports and live experiences — pictorial cards with venue detail
          </p>
        </div>
      </header>

      <div className="cal-events__stack">
        <EventGallery
          variant="management"
          source="foryou"
          title="For you · desk recommendations"
          subtitle="Personalized sport & concert access — expand for venue, hospitality, notes"
        />
        <EventGallery
          variant="management"
          source="all"
          title="Full calendar catalogue"
          subtitle="All sports & concerts — Hold seat or Draft invite from expanded details"
        />
      </div>
    </div>
  );
}
