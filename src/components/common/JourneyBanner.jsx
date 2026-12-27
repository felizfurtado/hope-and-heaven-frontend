import Link from "../../ui/Link";
import picture from "../../assets/home/journeys.png";
import "./JourneyBanner.css";

// The Journeys banner: the picture with real text over its dark left side.
export default function JourneyBanner({ to }) {
  const inside = (
    <>
      <img src={picture} alt="" />
      <span className="jb-text">
        <strong>Journeys</strong>
        <span>A few quiet minutes, one day at a time</span>
        <span className="jb-soon">Coming soon</span>
      </span>
    </>
  );
  return to ? <Link to={to} className="jb">{inside}</Link> : <div className="jb">{inside}</div>;
}
