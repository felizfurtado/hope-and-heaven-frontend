
import { useEffect, useState } from "react";
import BottomNav from "../components/common/BottomNav";
import InnerPageHeader from "../components/layout/InnerPageHeader";
import { apiFetch } from "../services/api";

// Hymn section is hidden until the hymn catalogue is ready.
const SHOW_HYMN = false;

// Split a block of text into paragraphs on blank lines.
// Pick one passage at random, avoiding the one shown last time for this
// question (remembered in localStorage) when there are 2 or more.
const pickPassage = (questionId, passages) => {
  if (passages.length === 0) return null;

  const key = `hh-last-passage-${questionId}`;
  let last = null;

  try {
    last = localStorage.getItem(key);
  } catch {
    last = null;
  }

  const choices =
    passages.length > 1
      ? passages.filter((item) => String(item.order) !== last)
      : passages;
  const pool = choices.length > 0 ? choices : passages;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  try {
    localStorage.setItem(key, String(chosen.order));
  } catch {
    // Storage unavailable: ignore, the choice just won't be remembered.
  }

  return chosen;
};

const toParagraphs = (text) =>
  (text || "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);

export default function BibleVersePage({
  feeling,
  situation,
  questionId,
  user,
  onNavigate,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [passage, setPassage] = useState(null);
  const [copyState, setCopyState] = useState("idle"); // idle | copied | failed
  const [failedSaintSlug, setFailedSaintSlug] = useState(null);
  const [expanded, setExpanded] = useState({
    reflection: true,
    saint: false,
    hymn: false,
    prayer: false,
  });

  useEffect(() => {
    if (!questionId) return;

    let cancelled = false;

    const fetchPassages = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch(`questions/${questionId}/passages/`);

        if (!response.ok) {
          throw new Error("Unable to load this reflection.");
        }

        const result = await response.json();

        if (!cancelled) {
          setData(result);
          setPassage(pickPassage(questionId, result.passages || []));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPassages();

    return () => {
      cancelled = true;
    };
  }, [questionId, reloadKey]);

  const saintName = data?.question?.saint;
  const saintSlug = data?.question?.saint_slug;
  const showSaintImage = Boolean(saintSlug) && saintSlug !== failedSaintSlug;
  const reflectionParagraphs = toParagraphs(passage?.reflection);

  const handleCopyPrayer = async () => {
    try {
      await navigator.clipboard.writeText(passage.prayer);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }

    window.setTimeout(() => setCopyState("idle"), 2200);
  };

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const passageId = passage?.id;

  useEffect(() => {
    if (!user || !passageId) return;
    let cancelled = false;

    apiFetch("saved-passages/")
      .then((response) => (response.ok ? response.json() : []))
      .then((items) => {
        if (!cancelled) {
          setSaved(items.some((item) => item.passage_id === passageId));
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [user, passageId]);

  const handleSavePassage = async () => {
    if (!user) {
      onNavigate("login");
      return;
    }
    setSaving(true);
    setNotice("");
    try {
      const response = saved
        ? await apiFetch(`saved-passages/${passageId}/`, { method: "DELETE" })
        : await apiFetch("saved-passages/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ passage_id: passageId }),
          });
      if (!response.ok) throw new Error();
      setSaved(!saved);
    } catch {
      setNotice("Couldn't save just now. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleSharePassage = async () => {
    const text = `${passage.verse_text}\n\n${passage.bible_reference}\n\n— Hope & Heaven`;
    try {
      if (navigator.share) {
        await navigator.share({ text, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
        setNotice("Copied.");
      }
    } catch (err) {
      if (err.name !== "AbortError") setNotice("Unable to share.");
    }
  };

  const toggleSection = (section) => {
    setExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const currentQuestion = data?.question?.text || "";

  const emotionName = feeling?.name || "";
  const subtopicName = situation?.title || "";

  return (
    <main className="hh-page hh-reflection relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] text-[#1D211D] shadow-[0_10px_45px_rgba(0,0,0,0.10)]">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-[90px] -top-[120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,173,85,0.20),transparent_68%)]" />

      {/* Header */}
      <InnerPageHeader
        onBack={() => onNavigate("questions")}
        backLabel="Back to questions"
      />

      {/* Page heading */}
      <section className="hh-title relative animate-[rise_0.6s_ease_both] px-[22px] pb-5 pt-5">
        <span className="mb-[10px] block text-[11px] font-semibold uppercase tracking-[2px] text-[#174735]">
          {emotionName ? `${emotionName} / Reflection` : "Reflection"}
        </span>

        <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#EAE3D5] bg-[#FFFCF5] px-3 py-[7px]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8AD55]" />
          <span className="truncate text-[12px] text-[#68675F]">
            {subtopicName}
          </span>
        </div>

        <h1 className="font-serif text-[29px] font-medium leading-[1.2] text-[#1D211D]">
          Your moment <em className="font-normal">with God.</em>
        </h1>

        <div className="my-4 h-[2px] w-[34px] rounded-full bg-[#D8AD55]" />

        <p className="max-w-[315px] text-[13.5px] leading-[1.65] text-[#68675F]">
          Take a moment to slow down. Let God's Word remind you that He
          is always near.
        </p>
      </section>

      {/* Loading */}
      {loading && (
        <div className="space-y-4 px-[22px] pt-2">
          {[150, 240, 180].map((height) => (
            <div
              key={height}
              style={{ height }}
              className="animate-pulse rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5]"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="px-[22px] pt-2">
          <div className="rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] p-6 text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E6EEE7] text-[#416C4B]">
              <i className="fa-solid fa-circle-exclamation text-lg" />
            </div>

            <p className="text-sm text-[#68675F]">{error}</p>

            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="mt-4 rounded-full bg-[#174735] px-5 py-2 text-xs font-semibold !text-white transition hover:bg-[#103629]"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {!loading && !error && (
        <>
        {/* Selected question */}
        <section className="mx-[22px] mt-7 rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] p-5">
          <div className="mb-3 flex items-center gap-2">
            <i className="fa-regular fa-heart text-[13px] text-[#B08B50]" />
            <span className="text-[11px] font-bold uppercase tracking-[1.3px] text-[#68675F]">
              What you're feeling
            </span>
          </div>
          <p className="font-reading text-[17.5px] leading-[1.6] text-[#263F32]">
            {currentQuestion}
          </p>
        </section>

        {!passage && (
          <section className="mt-9 px-[22px]">
            <div className="rounded-[22px] border border-dashed border-[#D8CFBC] bg-[#FFFCF5] p-6 text-center">
              <i className="fa-solid fa-book-open mb-3 text-[22px] text-[#174735]" />
              <p className="font-serif text-[18px] text-[#174735]">
                Content coming soon
              </p>
              <p className="mt-2 text-[12.5px] leading-[1.7] text-[#68675F]">
                We are still preparing Scripture and a reflection for this
                question. Please check back soon.
              </p>
            </div>
          </section>
        )}

        {/* Scripture */}
        {passage && (
        <section className="mt-9 px-[22px]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#68675F]">
                01 / Scripture
              </p>
              <h2 className="mt-1 font-serif text-[25px] text-[#1D211D]">
                A word from God
              </h2>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6EEE7]">
              <i className="fa-solid fa-book-open text-[#174735]" />
            </div>
          </div>

          <div className="rounded-[22px] bg-[#174735] p-5 text-[#FFFCF5]">
            <div className="mb-5 flex items-center justify-end">
              <i className="fa-solid fa-quote-right text-[22px] text-[#D8AD55]" />
            </div>

            <h3 className="font-serif text-[27px] leading-tight">
              {passage.bible_reference}
            </h3>
            {passage.translation && (
              <p className="mt-2 text-[12px] font-medium text-[#D8DCCF]">
                {passage.translation}
              </p>
            )}
            <p className="mt-5 whitespace-pre-line font-reading text-[16px] leading-[1.85] text-[#F7F2E8]">
              {passage.verse_text}
            </p>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={handleSavePassage}
                disabled={saving}
                aria-pressed={saved}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[13px] font-semibold !text-white disabled:opacity-60"
              >
                <i className={`${saved ? "fa-solid" : "fa-regular"} fa-bookmark`} aria-hidden="true" />
                {saved ? "Saved" : "Save"}
              </button>
              <button
                type="button"
                onClick={handleSharePassage}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[13px] font-semibold !text-white"
              >
                <i className="fa-solid fa-share-nodes" aria-hidden="true" />
                Share
              </button>
            </div>
            {notice && (
              <p role="status" className="mt-2 text-[12px] text-[#F7F2E8]">{notice}</p>
            )}
          </div>

          <p className="mt-3 text-center text-[11px] text-[#68675F]">
            Read the full Bible passage for context
          </p>
        </section>
        )}

        {/* Reflection */}
        {passage && (reflectionParagraphs.length > 0 || passage.takeaway) && (
        <section className="mt-9 px-[22px]">
          <div className="mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#68675F]">
              02 / Reflection
            </p>
            <h2 className="mt-1 font-serif text-[25px]">Let it sink in.</h2>
          </div>

          <div className="rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] p-5">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#E6EEE7]">
              <i className="fa-regular fa-sun text-[#174735]" />
            </div>

            {reflectionParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`${
                  index === 0 ? "" : "mt-3 "
                }font-reading text-[16px] leading-[1.85] text-[#55574E]`}
              >
                {paragraph}
              </p>
            ))}

            {passage.takeaway && (
              <div
                className={`${
                  reflectionParagraphs.length > 0
                    ? "mt-5 border-t border-[#EAE3D5] pt-4"
                    : ""
                }`}
              >
                <p className="font-reading text-[15.5px] italic leading-[1.7] text-[#174735]">
                  {passage.takeaway}
                </p>
              </div>
            )}
          </div>
        </section>
        )}

        {/* Saint */}
        {saintName && (
        <section className="mt-9 px-[22px]">
          <div className="mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#68675F]">
              03 / Saintly companion
            </p>
            <h2 className="mt-1 font-serif text-[25px]">Walk with the saints.</h2>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5]">
            {showSaintImage && (
              <div className="relative h-[320px] overflow-hidden bg-[#E8E2D4]">
                <img
                  key={saintSlug}
                  src={`${import.meta.env.BASE_URL}saints/${saintSlug}.webp`}
                  alt={saintName}
                  loading="lazy"
                  onError={() => setFailedSaintSlug(saintSlug)}
                  className="h-full w-full object-cover object-[center_15%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#172B20]/70 to-transparent" />
                <span className="absolute bottom-4 left-5 text-[11px] font-semibold uppercase tracking-[1.5px] text-white">
                  Saintly companion
                </span>
              </div>
            )}

            <div className="p-5">
              <h3 className="font-serif text-[26px] text-[#174735]">
                {saintName}
              </h3>
            </div>
          </div>
        </section>
        )}

        {/* Hymn (hidden for now) */}
        {SHOW_HYMN && (
        <section className="mt-9 px-[22px]">
          <div className="mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#68675F]">
              04 / Sacred music
            </p>
            <h2 className="mt-1 font-serif text-[25px]">Let the music speak.</h2>
          </div>

          <div className="flex items-center gap-4 rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] p-4">
            <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-[16px] bg-[#174735]">
              <i className="fa-solid fa-music text-[25px] text-[#D8AD55]" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[1px] text-[#9B8152]">
                A hymn for reflection
              </p>
              <h3 className="mt-1 font-serif text-[18px] text-[#174735]">
                Be Still, My Soul
              </h3>
              <p className="mt-1 text-[12px] text-[#68675F]">
                A hymn of trust and comfort
              </p>
            </div>

            <button
              onClick={() => toggleSection("hymn")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6EEE7] text-[#174735]"
            >
              <i className={`fa-solid fa-${expanded.hymn ? "pause" : "play"} text-[13px]`} />
            </button>
          </div>

          {expanded.hymn && (
            <p className="mt-2 text-[12px] text-[#68675F]">
              Demo play control only. Connect a licensed audio source when
              the hymn catalogue is ready.
            </p>
          )}
        </section>
        )}

        {/* Prayer */}
        {passage?.prayer && (
        <section className="mt-9 px-[22px]">
          <div className="rounded-[24px] bg-[#174735] p-6 text-[#FFFCF5]">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#D8DCCF]">
                04 / A prayer for you
              </p>
              <i className="fa-solid fa-hands-praying text-[20px] text-[#D8AD55]" />
            </div>

            <h2 className="mt-3 font-serif text-[28px] leading-tight">
              Let us pray.
            </h2>

            <p className="mt-5 whitespace-pre-line font-reading text-[16px] leading-[1.9] text-[#F7F2E8]">
              {passage.prayer}
            </p>

            <button
              type="button"
              onClick={handleCopyPrayer}
              aria-live="polite"
              className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-semibold transition active:scale-95 ${
                copyState === "copied"
                  ? "border-[#D8AD55] bg-[#D8AD55] !text-[#174735]"
                  : "border-white/25 bg-white/5 !text-[#D8DCCF] hover:bg-white/10"
              }`}
            >
              <i
                className={
                  copyState === "copied"
                    ? "fa-solid fa-check"
                    : "fa-regular fa-copy"
                }
              />
              {copyState === "copied"
                ? "Copied!"
                : copyState === "failed"
                ? "Couldn't copy"
                : "Copy prayer"}
            </button>
          </div>
        </section>
        )}
          </>
        )}

        {/* Finish */}
        <section className="px-[22px] pt-10">
          <div className="rounded-[26px] border border-[#EAE3D5] bg-gradient-to-b from-[#FFFCF5] to-[#F0E8D9] px-6 py-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#E6EEE7] text-[22px] text-[#174735]">
              <i className="fa-solid fa-dove" aria-hidden="true" />
            </span>
            <p className="mt-4 font-serif text-[24px] italic leading-snug text-[#174735]">
              Go in peace.
            </p>
            <div className="mx-auto my-3 h-[2px] w-[34px] rounded-full bg-[#D8AD55]" />
            <p className="text-[13px] leading-[1.7] text-[#68675F]">
              Carry these words with you today. You can come back to this
              moment whenever you need it.
            </p>

            <button
              type="button"
              onClick={() => onNavigate?.(user ? "home" : "explore")}
              className="mt-6 flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#174735] text-[14px] font-semibold !text-white shadow-[0_10px_20px_-12px_rgba(23,71,53,0.8)] active:scale-[0.98]"
            >
              <i className="fa-solid fa-hands-praying text-[13px]" aria-hidden="true" />
              Amen
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.("explore")}
              className="mt-3 bg-transparent text-[13px] font-semibold !text-[#174735]"
            >
              Explore other feelings
            </button>
          </div>
        </section>

      <BottomNav activePage="explore" onNavigate={onNavigate} />
    </main>
  );
}
