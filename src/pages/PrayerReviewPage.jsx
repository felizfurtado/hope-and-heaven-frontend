import { useState } from "react";
import PrayerLayout from "../components/prayer/PrayerLayout";
import PrayerList from "../components/prayer/PrayerList";
import timeAgo from "../components/prayer/timeAgo";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { listReviewPrayers, reviewPrayer } from "../services/prayers";

const BADGE = {
  pending: ["New request", "bg-[#F3EBDD] text-[#8A6D35]"],
  hidden: ["Reported 3 times", "bg-[#F5E4E1] text-[#9A4A3A]"],
  flagged: ["Crisis flagged", "bg-[#F5E4E1] text-[#9A4A3A]"],
};

// One thing to approve or reject: the request itself, or an update to it.
function ReviewRow({ label, text, canApprove, busy, onApprove, onReject }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[1.3px] text-[#8A6D35]">
        {label}
      </p>
      <p className="mt-1.5 whitespace-pre-line break-words font-reading text-[16px] leading-[1.65] text-[#1F3328]">
        {text}
      </p>
      <div className="mt-3 flex gap-2">
        {canApprove && (
          <button
            type="button"
            disabled={busy}
            onClick={onApprove}
            className="flex-1 rounded-full bg-[#174735] py-2.5 text-[12.5px] font-semibold !text-white disabled:opacity-50"
          >
            <i className="fa-solid fa-check mr-1.5" aria-hidden="true" />
            Approve
          </button>
        )}
        <button
          type="button"
          disabled={busy}
          onClick={onReject}
          className="flex-1 rounded-full border border-[#D8CFBC] bg-[#F7F2E8] py-2.5 text-[12.5px] font-semibold !text-[#9A4A3A] disabled:opacity-50"
        >
          <i className="fa-solid fa-xmark mr-1.5" aria-hidden="true" />
          Reject
        </button>
      </div>
    </div>
  );
}

function ReviewCard({ item, onChange, onRemove }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const requestWaiting = ["pending", "hidden", "flagged"].includes(item.status);
  const updateWaiting =
    item.update_text &&
    ["pending", "flagged"].includes(item.update_status) &&
    item.status !== "rejected";

  const act = async (action, target) => {
    setBusy(true);
    setError("");

    try {
      const next = await reviewPrayer(item.id, action, target);
      const stillWaiting =
        ["pending", "hidden", "flagged"].includes(next.status) ||
        (["pending", "flagged"].includes(next.update_status) &&
          next.status !== "rejected");

      if (stillWaiting) onChange(item.id, next);
      else onRemove(item.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const [badge, badgeStyle] = BADGE[item.status] || [
    "Update waiting",
    "bg-[#F3EBDD] text-[#8A6D35]",
  ];

  return (
    <article className="rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] p-5">
      <div className="flex items-center justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-[10.5px] font-semibold ${badgeStyle}`}>
          {badge}
        </span>
        <span className="text-[11px] text-[#8A897E]">
          {item.name} · {timeAgo(item.created_at)}
        </span>
      </div>

      <div className="mt-4 space-y-5">
        {requestWaiting && (
          <ReviewRow
            label="Prayer request"
            text={item.text}
            canApprove={item.status !== "flagged"}
            busy={busy}
            onApprove={() => act("approve", "request")}
            onReject={() => act("reject", "request")}
          />
        )}

        {updateWaiting && (
          <ReviewRow
            label="Update"
            text={item.update_text}
            canApprove={item.update_status === "pending"}
            busy={busy}
            onApprove={() => act("approve", "update")}
            onReject={() => act("reject", "update")}
          />
        )}
      </div>

      {item.status === "flagged" && (
        <p className="mt-3 text-[11.5px] text-[#9A4A3A]">
          This may be a crisis post. It can't be published, only rejected.
          Consider reaching out to the person if you can.
        </p>
      )}

      {error && (
        <p role="alert" className="mt-2 text-[12px] text-[#9A4A3A]">
          {error}
        </p>
      )}
    </article>
  );
}

export default function PrayerReviewPage({ onNavigate }) {
  const list = usePagedPrayers(listReviewPrayers);

  return (
    <PrayerLayout
      eyebrow="Prayer Circle"
      title="Review prayers"
      intro="Approve requests before they appear in the feed."
      onBack={() => onNavigate("prayers")}
      backLabel="Back to Prayer Circle"
      onNavigate={onNavigate}
    >
      <PrayerList
        list={list}
        emptyText="All caught up. Nothing to review."
        renderItem={(item) => (
          <ReviewCard
            key={item.id}
            item={item}
            onChange={list.updateItem}
            onRemove={list.removeItem}
          />
        )}
      />
    </PrayerLayout>
  );
}
