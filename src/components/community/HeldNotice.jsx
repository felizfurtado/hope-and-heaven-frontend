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
    <div className="mt-3 rounded-[14px] bg-[#F6ECD3] px-4 py-3 text-[12px] leading-[1.6] text-[#5E4A22]">
      <i className="fa-solid fa-shield-heart mr-1.5" aria-hidden="true" />
      {WHY[state] || "Not public."}
      {onPublish && (
        <button
          type="button"
          onClick={() => onPublish().catch((err) => setError(err.message))}
          className="ml-2 bg-transparent font-bold underline !text-[#174735]"
        >
          Publish
        </button>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
