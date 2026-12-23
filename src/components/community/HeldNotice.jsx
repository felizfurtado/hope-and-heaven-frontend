import { useState } from "react";

const WHY = {
  flagged: "Held by the safety check. Only admins can see it here.",
  hidden: "Hidden after reports. Only admins can see it here.",
  pending: "Sent before review was removed. Not public yet.",
};

// Shown to Felix and the admin on posts other people can't see.
export default function HeldNotice({ state, onPublish }) {
  const [error, setError] = useState("");
  if (!state) return null;

  return (
    <div className="card gold small" style={{ marginTop: 12, padding: "12px 16px" }}>
      {WHY[state] || "Not public."}
      {onPublish && (
        <button type="button" className="chip" style={{ marginLeft: 8 }} onClick={() => onPublish().catch((err) => setError(err.message))}>Publish</button>
      )}
      {error && <p role="alert" className="error">{error}</p>}
    </div>
  );
}
