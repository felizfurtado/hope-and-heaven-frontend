import { AboutScene } from "../ui/art/Scenes";
import { Card, Round, Rows } from "../ui/ui";

export default function AboutPage({ user }) {
  return (
    <>
      <div className="hero" style={{ aspectRatio: "400 / 290" }}>
        <AboutScene />
        <div className="hero-top"><Round to={user ? "/profile" : "/home"} icon="back" label="Back" kind="light" /></div>
        <div className="hero-text"><p className="strong" style={{ color: "var(--gold-soft)", marginBottom: 8 }}>About Hope &amp; Heaven</p><h1 className="display">You are never alone.</h1></div>
      </div>
      <div className="body" style={{ gap: 28 }}>
        <p className="text">Hope &amp; Heaven is a quiet place for Scripture, reflection and prayer. Bring what you’re feeling, and find a verse, a prayer and people who will pray with you.</p>
        <Card kind="gold"><p className="verse">Come to me, all you who labor and are heavily burdened, and I will give you rest.</p><p className="small" style={{ marginTop: 12, color: "#5d4a1d" }}>Matthew 11:28</p></Card>
        <Rows items={[{ icon: "globe", label: "Website", value: "hopeandheaven.com", href: "https://hopeandheaven.com/" }, { icon: "doc", label: "Privacy policy", to: "/privacy" }, { icon: "doc", label: "Terms", to: "/terms" }]} />
        <p className="muted center">Made by Asher</p>
      </div>
    </>
  );
}
