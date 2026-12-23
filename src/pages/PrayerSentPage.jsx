import Link from "../ui/Link";
import { NightScene } from "../ui/art/Scenes";
import { Btn } from "../ui/ui";

export default function PrayerSentPage() {
  return (
    <>
      <div className="hero" style={{ aspectRatio: "400 / 370" }}><NightScene /></div>
      <div className="body grow center">
        <div className="stack">
          <h1 className="display">You’re not carrying this alone now.</h1>
          <p className="text" style={{ color: "var(--on-green)" }}>Your request is in the Prayer Circle.</p>
        </div>
        <div className="actions push">
          <Btn to="/prayers" kind="gold" icon="pray">Pray for someone else</Btn>
          <Btn to="/prayer-mine" kind="deep">See my request</Btn>
          <Link to="/home" className="link">Back to Home</Link>
        </div>
      </div>
    </>
  );
}
