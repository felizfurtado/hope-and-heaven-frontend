import { useState } from "react";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { Head, Rows } from "../ui/ui";

const QUESTIONS = [
  ["Can people see who I am?", "Not if you post anonymously. Others see “Someone”. Our admins can still tell who posted."],
  ["Is Hope & Heaven free?", "Yes. Comfort, prayer, stories and journeys are free."],
  ["Where are my saved verses?", "Open Settings, then My saved verses."],
  ["How do I delete my account?", "Open Settings and choose Delete my account at the bottom."],
];

export default function SupportPage({ user }) {
  const [open, setOpen] = useState(0);
  return (
    <>
      <Head title="Help and support" back={user ? "/profile" : "/home"} />
      <div className="body">
        <section className="group" style={{ gap: 20 }}>
          <h2 className="title">How can we help?</h2>
          <div className="rows">
            {QUESTIONS.map(([q, a], i) => (
              <div key={q}>
                <button type="button" className="row" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span className="label strong">{q}</span><span style={{ transform: open === i ? "rotate(180deg)" : undefined }}><Icon name="down" size={20} /></span></button>
                {open === i && <p className="muted" style={{ padding: "0 16px 18px", lineHeight: 1.6 }}>{a}</p>}
              </div>
            ))}
          </div>
        </section>
        <section className="group"><h2 className="heading">Talk to us</h2><Rows items={[{ icon: "mail", label: "Email us", href: "mailto:support@hopeandheaven.com" }, { icon: "flag", label: "Report a problem", href: "mailto:support@hopeandheaven.com?subject=Problem" }]} /></section>
        <Link to="/prayer-help" className="card line" style={{ padding: 18, border: 0, background: "var(--red)", color: "#fff" }}><Icon name="phone" /><span className="grow"><span className="strong">Not safe, or in crisis?</span><br /><span className="small">See who to call right now</span></span><Icon name="chev" size={20} /></Link>
      </div>
    </>
  );
}
