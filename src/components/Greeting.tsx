import { getTimeGreeting, memberProfile } from "../data/mockMember";
import "./Greeting.css";

export function Greeting() {
  const greeting = getTimeGreeting();

  return (
    <header className="greeting fade-in-up">
      <p className="greeting__arabic">{memberProfile.arabicName}</p>
      <h1 className="greeting__title">
        {greeting}, {memberProfile.honorific} {memberProfile.firstName}
      </h1>
      <p className="greeting__sub">
        Hope you are doing well. Please tell me what you are expecting today.
      </p>
    </header>
  );
}
