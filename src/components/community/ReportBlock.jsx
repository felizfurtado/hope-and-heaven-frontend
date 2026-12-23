import { useState } from "react";
import { Icon } from "../../ui/Icon";

// The two safety buttons under someone else's post.
export default function ReportBlock({ onReport, onBlock }) {
  const [reported, setReported] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (question, action, done) => {
    if (busy || !window.confirm(question)) return;
    setBusy(true);
    setError("");
    try {
      await action();
      done?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="safety-area">
      <div className="safety">
        <button type="button" disabled={reported || busy} onClick={() => run("Report this post? We will look at it.", onReport, () => setReported(true))}>
          <Icon name={reported ? "check" : "flag"} size={17} />
          {reported ? "Reported, thank you" : "Report"}
        </button>
        <button type="button" disabled={busy} onClick={() => run("Block this person? You won't see their posts any more. You can undo this in Settings.", onBlock)}>
          <Icon name="block" size={17} />
          Block this person
        </button>
      </div>
      {error && <p role="alert" className="error small">{error}</p>}
    </div>
  );
}
