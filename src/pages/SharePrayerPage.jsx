import { useState } from "react";
import Link from "../ui/Link";
import CategoryPick from "../ui/CategoryPick";
import { Btn, Head, Toggle } from "../ui/ui";
import { createPrayer } from "../services/prayers";

const MAX = 500;

export default function SharePrayerPage({ onNavigate }) {
  const [text, setText] = useState("");
  const [anonymous, setAnonymous] = useState(true);
  const [category, setCategory] = useState("other");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    if (!text.trim()) return setError("Write a few words so people know what to pray for.");
    setSending(true);
    setError("");
    try {
      const result = await createPrayer(text.trim(), anonymous, category);
      onNavigate(result.show_crisis_help ? "prayer-help" : "prayer-sent");
    } catch (err) {
      // The crisis check can also trigger on a request that was refused.
      if (err.data?.show_crisis_help) return onNavigate("prayer-help");
      setError(err.message);
      setSending(false);
    }
  };

  return (
    <>
      <Head title="Request prayer" back="/prayers" />
      <form className="body grow" onSubmit={submit} noValidate>
        <div className="field">
          <h2 className="title">What can we pray for?</h2>
          <label htmlFor="request" className="muted" style={{ fontWeight: 400, marginBottom: 8 }}>Share as much or as little as you like.</label>
          <textarea id="request" className="input" maxLength={MAX} value={text} onChange={(e) => { setText(e.target.value); setError(""); }} placeholder="I can’t sleep and I’m scared about my new job…" />
          <p className="tiny muted" style={{ textAlign: "right" }}>{text.length} / {MAX}</p>
          {error && <p className="error" role="alert">{error}</p>}
        </div>
        <div className="group">
          <span className="strong">This is about</span>
          <CategoryPick label="Prayer category" value={category} onChange={setCategory} />
        </div>
        <div className="rows"><Toggle on={anonymous} onChange={setAnonymous} label="Post anonymously" note="Others will see “Someone”. Admins can still tell who posted." /></div>
        <div className="actions push">
          <Btn type="submit" icon="pray" disabled={sending}>{sending ? "Sending…" : "Send request"}</Btn>
          <Link to="/prayer-help" className="link red">I need help right now</Link>
        </div>
      </form>
    </>
  );
}
