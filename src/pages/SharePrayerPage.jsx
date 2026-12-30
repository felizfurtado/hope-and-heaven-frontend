import { useState } from "react";
import { Icon } from "../ui/Icon";
import { AnonymousSwitch, NoteBox, Topics } from "../ui/compose";
import { Head } from "../ui/ui";
import { createPrayer } from "../services/prayers";

const MAX = 500;

export default function SharePrayerPage({ onNavigate }) {
  const [text, setText] = useState("");
  const [anonymous, setAnonymous] = useState(true);
  const [category, setCategory] = useState("other");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    if (!text.trim()) return setError("Write a few words so people know what to pray for.");
    setSending(true);
    setError("");
    try {
      const result = await createPrayer(text.trim(), anonymous, category);
      if (result.show_crisis_help) return onNavigate("prayer-help");
      setSent(true);
      setSending(false);
      window.scrollTo(0, 0);
    } catch (err) {
      // The crisis check can also trigger on a request that was refused.
      if (err.data?.show_crisis_help) return onNavigate("prayer-help");
      setError(err.message);
      setSending(false);
    }
  };

  const startAgain = () => {
    setText("");
    setAnonymous(true);
    setCategory("other");
    setSent(false);
  };

  return (
    <>
      <Head title="Request prayer" back="/prayers" card="Share as much or as little as you like." />
      {sent ? (
        <div className="rp" role="status">
          <h2 className="rp-title">Your request is sent</h2>
          <p className="rp-sub">You are not carrying this alone.</p>
          <blockquote>{text.trim()}</blockquote>
          <button type="button" className="rp-send" onClick={() => onNavigate("prayers")}>See the Prayer Circle</button>
          <button type="button" className="rp-again" onClick={startAgain}>Write another</button>
        </div>
      ) : (
        <form className="rp" onSubmit={submit} noValidate>
          <h2 className="rp-title">What can we pray for?</h2>
          <div className="rp-card">
            <NoteBox value={text} max={MAX} onChange={(v) => { setText(v); setError(""); }} readOnly={sending} placeholder="I can’t sleep and I’m scared about my new job..." aria-label="What can we pray for?" />
            <Topics legend="This is about" value={category} onChange={setCategory} />
            <AnonymousSwitch on={anonymous} onChange={setAnonymous} />
            {error && <p className="rp-error" role="alert">{error}</p>}
            <button type="submit" className="rp-send" disabled={!text.trim() || sending}>
              <Icon name="pray" size={20} /> {sending ? "Sending" : "Send request"}
            </button>
          </div>
        </form>
      )}
    </>
  );
}
