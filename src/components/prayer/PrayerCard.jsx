import { useRef, useState } from "react";
import { reportPrayer, togglePrayed } from "../../services/prayers";
import timeAgo from "./timeAgo";

const REPORT_REASONS = [
  "Inappropriate or offensive",
  "Spam or advertising",
  "Shares someone's private details",
  "Someone may be in danger",
];
const DANGER = REPORT_REASONS[3];

export default function PrayerCard({ item, onChange, onHelp }) {
  const [prayError, setPrayError] = useState("");
  const [report, setReport] = useState("closed"); // closed | open | sending | done
  const [reportError, setReportError] = useState("");
  const [reportedDanger, setReportedDanger] = useState(false);
  const praying = useRef(false); // ignores taps while one is being saved

  const count = item.prayer_count;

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
    <article className="rounded-[24px] border border-[#EAE3D5] bg-[#FFFCF5] p-5 shadow-[0_6px_18px_rgba(35,50,37,0.06)]">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E6EEE7] text-[15px] text-[#174735]">
          <i className="fa-solid fa-user" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="truncate font-serif text-[17px] font-semibold text-[#174735]">
            {item.name}
          </h2>
          <p className="text-[11px] text-[#8A897E]">
            <i className="fa-regular fa-clock mr-1" aria-hidden="true" />
            {timeAgo(item.created_at)}
          </p>
        </div>

        {!item.is_mine && report !== "done" && (
          <button
            type="button"
            onClick={() => setReport(report === "closed" ? "open" : "closed")}
            aria-expanded={report !== "closed"}
            className="shrink-0 self-start bg-transparent py-1 text-[11px] !text-[#8A897E]"
          >
            <i className="fa-regular fa-flag mr-1" aria-hidden="true" />
            Report
          </button>
        )}
      </div>

      <p className="mt-4 whitespace-pre-line break-words font-reading text-[17px] leading-[1.75] text-[#1F3328]">
        {item.text}
      </p>

      {item.update_text && (
        <div className="mt-4 rounded-[16px] border-l-[3px] border-[#D8AD55] bg-[#F5EEDF] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[1.3px] text-[#8A6D35]">
            <i className="fa-solid fa-seedling mr-1.5" aria-hidden="true" />
            Update
          </p>
          <p className="mt-1.5 whitespace-pre-line break-words font-reading text-[15px] leading-[1.7] text-[#1F3328]">
            {item.update_text}
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE3D5] pt-4">
        <span className="flex items-center gap-2 text-[12.5px] text-[#77766E]">
          <i
            className={`${count > 0 ? "fa-solid" : "fa-regular"} fa-heart text-[14px] text-[#C4973F]`}
            aria-hidden="true"
          />
          {count} {count === 1 ? "person" : "people"} prayed
        </span>

        {!item.is_mine && (
          <button
            type="button"
            onClick={handlePray}
            aria-pressed={item.has_prayed}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[12.5px] font-semibold transition active:scale-95 ${
              item.has_prayed
                ? "border-[#174735] bg-[#174735] !text-white"
                : "border-[#174735]/25 bg-[#E6EEE7] !text-[#174735]"
            }`}
          >
            <i className="fa-solid fa-hands-praying" aria-hidden="true" />
            I prayed
          </button>
        )}
      </div>

      {prayError && (
        <p role="alert" className="mt-2 text-[12px] text-[#9A4A3A]">
          {prayError}
        </p>
      )}

      {(report === "open" || report === "sending") && (
        <div className="mt-3 border-t border-[#EAE3D5] pt-3">
          <p className="mb-2 text-[12px] text-[#77766E]">
            Why are you reporting this?
          </p>
          <div className="flex flex-col gap-2">
            {REPORT_REASONS.map((reason) => (
              <button
                key={reason}
                type="button"
                disabled={report === "sending"}
                onClick={() => handleReport(reason)}
                className="rounded-[12px] border border-[#EAE3D5] bg-[#F7F2E8] px-3 py-2 text-left text-[12px] !text-[#263F32] disabled:opacity-60"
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
          Thank you, we'll review it.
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
