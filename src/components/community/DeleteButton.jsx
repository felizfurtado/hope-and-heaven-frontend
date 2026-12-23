import { useState } from "react";
import { Icon } from "../../ui/Icon";

// "Delete" that asks once before doing it.
export default function DeleteButton({ onDelete }) {
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const confirm = async () => {
    setBusy(true);
    setError("");
    try {
      await onDelete();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  if (!asking) {
    return <button type="button" className="btn red" onClick={() => setAsking(true)}><Icon name="trash" size={20} />Delete</button>;
  }

  return (
    <div className="stack tight center">
      <p className="small">Delete for everyone?</p>
      <div className="two">
        <button type="button" className="btn mid soft" onClick={() => setAsking(false)} disabled={busy}>Cancel</button>
        <button type="button" className="btn mid red" onClick={confirm} disabled={busy}>{busy ? "Deleting…" : "Delete"}</button>
      </div>
      {error && <p role="alert" className="error">{error}</p>}
    </div>
  );
}
