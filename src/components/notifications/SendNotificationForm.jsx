import { useState } from "react";
import { sendNotification } from "../../services/notifications";

// Only shown to the people allowed to send (the server checks too).
export default function SendNotificationForm({ onSent }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const ready = title.trim() && message.trim() && !sending;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!ready) return;

    setSending(true);
    setError("");

    try {
      await sendNotification(title.trim(), message.trim());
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
    return (
      <div className="px-5 pb-5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#174735] py-3.5 text-[12.5px] font-semibold !text-white"
        >
          <i className="fa-solid fa-plus" aria-hidden="true" />
          New notification
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-[14px] border border-[#EAE3D5] bg-white p-3 text-[16px] text-[#1F3328] focus:border-[#174735] focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="px-5 pb-5">
      <div className="space-y-3 rounded-[24px] border border-[#EAE3D5] bg-[#FFFCF5] p-5">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={100}
          placeholder="Title"
          aria-label="Title"
          className={field}
        />
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={500}
          rows={4}
          placeholder="Message"
          aria-label="Message"
          className={`${field} resize-none font-reading`}
        />
        <p className="text-right text-[11px] text-[#8A897E]">
          {message.length} / 500
        </p>

        {error && (
          <p role="alert" className="text-[12px] text-[#9A4A3A]">
            {error}
          </p>
        )}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!ready}
            className="rounded-full bg-[#174735] px-5 py-2.5 text-[12px] font-semibold !text-white disabled:opacity-50"
          >
            {sending ? "Sending..." : "Send to everyone"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            disabled={sending}
            className="rounded-full px-4 py-2.5 text-[12px] !text-[#77766E]"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
