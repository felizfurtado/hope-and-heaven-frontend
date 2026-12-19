import { useRef, useState } from "react";
import { categoryLabel } from "../../services/community";
import {
  deletePrayer,
  publishPrayer,
  reportPrayer,
  togglePrayed,
} from "../../services/prayers";
import DeleteButton from "../community/DeleteButton";
import HeldNotice from "../community/HeldNotice";
import timeAgo from "./timeAgo";

const REPORT_REASONS = [
  "Inappropriate or offensive",
  "Spam or advertising",
  "Shares someone's private details",
  "Someone may be in danger",
];
const DANGER = REPORT_REASONS[3];

// One prayer in the Prayer Circle feed, styled like a notification card.
export default function PrayerCard({ item, onChange, onRemove, onHelp }) {
  const [prayError, setPrayError] = useState("");
  const [report, setReport] = useState("closed"); // closed | open | sending | done
  const [reportError, setReportError] = useState("");
  const [reportedDanger, setReportedDanger] = useState(false);
  const [burst, setBurst] = useState(false);
  const praying = useRef(false); // ignores taps while one is being saved

  const count = item.prayer_count;
  const initial = (item.name || "S").trim().charAt(0).toUpperCase();

  const handlePray = async () => {
    if (praying.current) return;
    praying.current = true;
    setPrayError("");

    const before = { has_prayed: item.has_prayed, prayer_count: count };

    // Show the result straight away, then confirm with the server.
    onChange(item.id, {
      has_prayed: !before.has_prayed,
      prayer_count: count + (before.has_prayed ? -1 : 1),
    });

    try {
      const result = await togglePrayed(item.id);
      onChange(item.id, {
        has_prayed: result.has_prayed,
        prayer_count: result.prayer_count,
      });
    } catch (err) {
      onChange(item.id, before);
      setPrayError(err.message);
    } finally {
      praying.current = false;
    }
  };

  // Double tap the post to pray (never un-prays by accident).
  const handleDoubleTap = () => {
    if (item.is_mine) return;
    setBurst(true);
    setTimeout(() => setBurst(false), 700);
    if (!item.has_prayed) handlePray();
  };

  const handleDelete = async () => {
    await deletePrayer(item.id);
    onRemove(item.id);
  };

  const handlePublish = async () => {
    await publishPrayer(item.id);
    onChange(item.id, { state: "" });
  };

  const handleReport = async (reason) => {
    setReport("sending");
    setReportError("");

    try {
      await reportPrayer(item.id, reason);
      setReportedDanger(reason === DANGER);
      setReport("done");
    } catch (err) {
      setReportError(err.message);
      setReportedDanger(reason === DANGER);
      setReport("open");
    }
  };

  return (
    <article className="rounded-[24px] border border-[#D5E3D6] bg-[#FFFCF5] p-5 shadow-[0_6px_18px_rgba(35,50,37,0.06)]">
      {/* Header: avatar, name, time, menu */}
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E6EEE7] font-serif text-[16px] font-semibold text-[#174735]">
          {initial}
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="truncate font-serif text-[16px] font-semibold leading-[1.3] text-[#174735]">
            {item.name}
          </h2>
          <p className="mt-0.5 text-[12px] text-[#68675F]">
            <i className="fa-regular fa-clock mr-1" aria-hidden="true" />
            {timeAgo(item.created_at)}
          </p>
        </div>

        {!item.is_mine && report !== "done" && (
          <button
            type="button"
            onClick={() => setReport(report === "closed" ? "open" : "closed")}
            aria-expanded={report !== "closed"}
            aria-label="Report this request"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-transparent text-[15px] !text-[#68675F] transition hover:bg-[#F7F2E8]"
          >
            <i className="fa-solid fa-ellipsis" aria-hidden="true" />
          </button>
        )}
      </div>

      <span className="mt-3 inline-block rounded-full bg-[#E6EEE7] px-3 py-1 text-[11px] font-semibold text-[#174735]">
        {categoryLabel(item.category)}
      </span>

      {/* The prayer (double tap to pray) */}
      <p
        onDoubleClick={handleDoubleTap}
        className="relative mt-3 select-none whitespace-pre-line break-words font-reading text-[15.5px] leading-[1.75] text-[#1F3328] [touch-action:manipulation]"
      >
        {item.text}
        {burst && (
          <i
            className="fa-solid fa-hands-praying pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping text-[48px] text-[#174735]/60"
            aria-hidden="true"
          />
        )}
      </p>

      {item.update_text && (
        <div className="mt-4 rounded-[16px] border-l-[3px] border-[#D8AD55] bg-[#F5EEDF] p-4">
          <p className="text-[11px] font-bold uppercase tracking-[1.3px] text-[#8A6D35]">
            <i className="fa-solid fa-seedling mr-1.5" aria-hidden="true" />
            Update
          </p>
          <p className="mt-1.5 whitespace-pre-line break-words font-reading text-[14.5px] leading-[1.7] text-[#1F3328]">
            {item.update_text}
          </p>
        </div>
      )}

      <HeldNotice
        state={item.state}
        onPublish={item.state === "flagged" ? null : handlePublish}
      />

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EAE3D5] pt-3">
        <span className="flex items-center gap-2 text-[12px] text-[#68675F]">
          <i
            className={`${count > 0 ? "fa-solid" : "fa-regular"} fa-heart text-[14px] text-[#C4973F]`}
            aria-hidden="true"
          />
          {count} {count === 1 ? "person" : "people"} prayed
        </span>

        {!item.is_mine && !item.state && (
          <button
            type="button"
            onClick={handlePray}
            aria-pressed={item.has_prayed}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-semibold transition active:scale-95 ${
              item.has_prayed
                ? "border-[#174735] bg-[#174735] !text-white"
                : "border-[#174735]/25 bg-[#E6EEE7] !text-[#174735]"
            }`}
          >
            <i className="fa-solid fa-hands-praying" aria-hidden="true" />
            {item.has_prayed ? "Prayed" : "I prayed"}
          </button>
        )}
      </div>

      {item.can_delete && !item.is_mine && (
        <div className="mt-2 flex justify-end">
          <DeleteButton onDelete={handleDelete} />
        </div>
      )}

      {prayError && (
        <p role="alert" className="mt-2 text-[12px] text-[#9A4A3A]">
          {prayError}
        </p>
      )}

      {(report === "open" || report === "sending") && (
        <div className="mt-3 rounded-[16px] border border-[#EAE3D5] bg-[#F7F2E8] p-3">
          <p className="mb-2 text-[12px] text-[#68675F]">
            Why are you reporting this?
          </p>
          <div className="flex flex-col gap-2">
            {REPORT_REASONS.map((reason) => (
              <button
                key={reason}
                type="button"
                disabled={report === "sending"}
                onClick={() => handleReport(reason)}
                className="rounded-[12px] border border-[#EAE3D5] bg-[#FFFCF5] px-3 py-2 text-left text-[12px] !text-[#263F32] disabled:opacity-60"
              >
                {reason}
              </button>
            ))}
          </div>
          {reportError && (
            <p role="alert" className="mt-2 text-[12px] text-[#9A4A3A]">
              {reportError}
            </p>
          )}
        </div>
      )}

      {report === "done" && (
        <p role="status" className="mt-3 text-[12px] text-[#416C4B]">
          Thank you, we'll look at it.
        </p>
      )}

      {/* Offered even if sending the report failed. */}
      {reportedDanger && report !== "closed" && (
        <button
          type="button"
          onClick={onHelp}
          className="mt-2 bg-transparent text-[12px] font-semibold underline !text-[#174735]"
        >
          See helplines you can share or call
        </button>
      )}
    </article>
  );
}
