import { useState } from "react";
import { sendNotification } from "../../services/notifications";
import { cleanSvg, isDrawable, svgSrc } from "../../services/svg";

// Only shown to the people allowed to send (the server checks too).
export default function SendNotificationForm({ onSent }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const svg = cleanSvg(code);
  const badSvg = Boolean(svg) && !isDrawable(svg);
  const ready = title.trim() && message.trim() && !badSvg && !sending;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!ready) return;

    setSending(true);
    setError("");

    try {
      await sendNotification(title.trim(), message.trim(), svg);
      setCode("");
      setTitle("");
      setMessage("");
      setOpen(false);
      onSent();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  if (!open) {
    return <button type="button" className="btn mid" onClick={() => setOpen(true)}>New notification</button>;
  }

  return (
    <form onSubmit={handleSubmit} className="card stack">
      <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="Title" aria-label="Title" />
      <textarea className="input" style={{ minHeight: 110 }} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} placeholder="Message" aria-label="Message" />
      <p className="tiny muted" style={{ textAlign: "right" }}>{message.length} / 500</p>
      <textarea className="input" style={{ minHeight: 110, fontFamily: "monospace", fontSize: 13 }} value={code} onChange={(e) => setCode(e.target.value)} maxLength={100000} spellCheck={false} placeholder="SVG code for the picture (optional): <svg …> … </svg>" aria-label="SVG code" />
      {badSvg && <p role="alert" className="error">This code can’t be drawn. Paste one whole drawing, from &lt;svg to &lt;/svg&gt;.</p>}
      {svg && !badSvg && <span className="nt-pic" style={{ display: "block", alignSelf: "center" }}><img src={svgSrc(svg)} alt="Preview of your picture" /></span>}
      {error && <p role="alert" className="error">{error}</p>}
      <div className="two">
        <button type="button" className="btn mid soft" onClick={() => setOpen(false)} disabled={sending}>Cancel</button>
        <button type="submit" className="btn mid" disabled={!ready}>{sending ? "Sending…" : "Send to everyone"}</button>
      </div>
    </form>
  );
}
