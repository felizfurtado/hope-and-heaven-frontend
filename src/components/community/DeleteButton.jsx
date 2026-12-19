import { useState } from "react";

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
    return (
      <button
        type="button"
        onClick={() => setAsking(true)}
        className="bg-transparent py-2 text-[12px] font-semibold !text-[#9A4A3A]"
      >
        <i className="fa-regular fa-trash-can mr-1.5" aria-hidden="true" />
        Delete
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[12px] text-[#263F32]">Delete for everyone?</span>
      <button
        type="button"
        onClick={confirm}
        disabled={busy}
        className="rounded-full bg-[#9A4A3A] px-4 py-2 text-[12px] font-semibold !text-white disabled:opacity-50"
      >
        {busy ? "Deleting..." : "Yes, delete"}
      </button>
      <button
        type="button"
        onClick={() => setAsking(false)}
        disabled={busy}
        className="bg-transparent px-2 py-2 text-[12px] !text-[#68675F]"
      >
        Keep
      </button>
      {error && (
        <p role="alert" className="w-full text-[12px] text-[#9A4A3A]">
          {error}
        </p>
      )}
    </div>
  );
}
