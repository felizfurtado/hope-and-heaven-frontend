import { useState } from "react";
import PrayerLayout from "../components/prayer/PrayerLayout";
import PrayerList from "../components/prayer/PrayerList";
import timeAgo from "../components/prayer/timeAgo";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { deletePrayer, listMyPrayers, saveUpdate } from "../services/prayers";

const MAX_UPDATE = 300;

const STATUS = {
  pending: ["Waiting for review", "bg-[#F3EBDD] text-[#8A6D35]"],
  hidden: ["Waiting for review", "bg-[#F3EBDD] text-[#8A6D35]"],
  approved: ["Live", "bg-[#E6EEE7] text-[#2F5D3A]"],
  rejected: ["Not approved", "bg-[#EEEBE4] text-[#6F6D65]"],
  // Crisis-flagged: worded gently, with a link to help.
  flagged: ["Not published", "bg-[#EEEBE4] text-[#6F6D65]"],
};

const UPDATE_NOTE = {
  pending: "Your update is waiting for review.",
  rejected: "Your update was not approved.",
  flagged: "Your update was not published.",
};

function MyPrayerCard({ item, onChange, onRemove, onHelp }) {
  const [mode, setMode] = useState("view"); // view | editing | deleting
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [label, labelStyle] = STATUS[item.status] || STATUS.pending;
  const needsHelpLink =
    item.status === "flagged" || item.update_status === "flagged";
  const canUpdate =
    item.status === "approved" && item.update_status !== "flagged";

  const open = (nextMode) => {
    setError("");
    setDraft(item.update_text || "");
    setMode(nextMode);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!draft.trim() || busy) return;

    setBusy(true);
    setError("");

    try {
      const result = await saveUpdate(item.id, draft.trim());

      if (result.show_crisis_help) {
        onHelp();
        return;
      }
      onChange(item.id, {
        update_text: result.update_text,
        update_status: result.update_status,
      });
      setMode("view");
    } catch (err) {
      if (err.data?.show_crisis_help) {
        onHelp();
        return;
      }
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    setError("");

    try {
      await deletePrayer(item.id);
      onRemove(item.id);
    } catch (err) {
      if (err.status === 404) {
        onRemove(item.id); // already gone
        return;
      }
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <article className="rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] p-5">
      <div className="flex items-center justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-[10.5px] font-semibold ${labelStyle}`}>
          {label}
        </span>
        <span className="text-[11px] text-[#8A897E]">
          {timeAgo(item.created_at)}
        </span>
      </div>

      <p className="mt-4 whitespace-pre-line break-words font-reading text-[17px] leading-[1.75] text-[#1F3328]">
        {item.text}
      </p>

      {item.status === "approved" && (
        <p className="mt-3 text-[12.5px] text-[#77766E]">
          <i
            className={`${item.prayer_count > 0 ? "fa-solid" : "fa-regular"} fa-heart mr-2 text-[14px] text-[#C4973F]`}
            aria-hidden="true"
          />
          {item.prayer_count} {item.prayer_count === 1 ? "person" : "people"} prayed
        </p>
      )}

      {item.update_text && mode !== "editing" && (
        <div className="mt-4 rounded-[16px] bg-[#E6EEE7] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[1.3px] text-[#416C4B]">
            Update
          </p>
          <p className="mt-1 whitespace-pre-line break-words font-reading text-[14px] leading-[1.65] text-[#263F32]">
            {item.update_text}
          </p>
          {UPDATE_NOTE[item.update_status] && (
            <p className="mt-2 text-[11px] text-[#77766E]">
              {UPDATE_NOTE[item.update_status]}
            </p>
          )}
        </div>
      )}

      {needsHelpLink && (
        <button
          type="button"
          onClick={onHelp}
          className="mt-3 bg-transparent text-[12.5px] font-semibold underline !text-[#174735]"
        >
          Need help now?
        </button>
      )}

      {mode === "editing" && (
        <form onSubmit={handleSave} className="mt-4">
          <label htmlFor={`update-${item.id}`} className="sr-only">
            Your update
          </label>
          <textarea
            id={`update-${item.id}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={MAX_UPDATE}
            rows={3}
            placeholder="e.g. Thank you, the surgery went well"
            className="w-full resize-none rounded-[14px] border border-[#EAE3D5] bg-white p-3 font-reading text-[16px] leading-[1.6] text-[#263F32] focus:border-[#174735] focus:outline-none"
          />
          <div className="mt-1 flex justify-between text-[11px] text-[#8A897E]">
            <span>Updates are reviewed before others see them.</span>
            <span>
              {draft.length} / {MAX_UPDATE}
            </span>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="submit"
              disabled={!draft.trim() || busy}
              className="rounded-full bg-[#174735] px-5 py-2 text-[12px] font-semibold !text-white disabled:opacity-50"
            >
              {busy ? "Saving..." : "Save update"}
            </button>
            <button
              type="button"
              onClick={() => open("view")}
              disabled={busy}
              className="rounded-full bg-transparent px-4 py-2 text-[12px] !text-[#77766E]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {mode === "view" && (
        <div className="mt-4 flex items-center gap-2">
          {canUpdate && (
            <button
              type="button"
              onClick={() => open("editing")}
              className="rounded-full border border-[#D8CFBC] bg-[#F7F2E8] px-4 py-2 text-[12px] font-semibold !text-[#174735]"
            >
              {item.update_text ? "Edit update" : "Add update"}
            </button>
          )}
          <button
            type="button"
            onClick={() => open("deleting")}
            className="ml-auto bg-transparent py-2 text-[12px] !text-[#9A4A3A]"
          >
            Delete
          </button>
        </div>
      )}

      {mode === "deleting" && (
        <div className="mt-4 border-t border-[#EAE3D5] pt-3">
          <p className="text-[12.5px] text-[#263F32]">
            Delete this request? This can't be undone.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={handleDelete}
              disabled={busy}
              className="rounded-full bg-[#9A4A3A] px-5 py-2 text-[12px] font-semibold !text-white disabled:opacity-50"
            >
              {busy ? "Deleting..." : "Yes, delete"}
            </button>
            <button
              type="button"
              onClick={() => open("view")}
              disabled={busy}
              className="rounded-full bg-transparent px-4 py-2 text-[12px] !text-[#77766E]"
            >
              Keep it
            </button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-2 text-[12px] text-[#9A4A3A]">
          {error}
        </p>
      )}
    </article>
  );
}

export default function MyPrayersPage({ onNavigate }) {
  const list = usePagedPrayers(listMyPrayers);

  return (
    <PrayerLayout
      eyebrow="Prayer Circle"
      title="My requests"
      onBack={() => onNavigate("prayers")}
      backLabel="Back to Prayer Circle"
      onNavigate={onNavigate}
    >
      <PrayerList
        list={list}
        emptyText="You haven't shared a prayer request yet"
        renderItem={(item) => (
          <MyPrayerCard
            key={item.id}
            item={item}
            onChange={list.updateItem}
            onRemove={list.removeItem}
            onHelp={() => onNavigate("prayer-help")}
          />
        )}
      />
    </PrayerLayout>
  );
}
