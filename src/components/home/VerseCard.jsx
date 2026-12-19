import { useEffect, useState } from "react";
import { apiFetch } from "../../services/api";

export default function VerseCard({ verse, loading, onToast, onSavedChange }) {
  const [savedId, setSavedId] = useState(null);
  const saved = Boolean(verse?.id) && savedId === verse.id;
  const [saving, setSaving] = useState(false);
  const [checkingSaved, setCheckingSaved] = useState(false);

  // Check whether this verse is already saved
  useEffect(() => {
    if (!verse?.id || loading) return;

    const controller = new AbortController();

    const checkSaved = async () => {
      try {
        setCheckingSaved(true);

        const response = await apiFetch("saved-verses/", {
          method: "GET",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to check saved verses.");
        }

        const data = await response.json();

        const found =
          Array.isArray(data) &&
          data.some((item) => item.verse_id === verse.id);
        setSavedId(found ? verse.id : null);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Check saved verse error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCheckingSaved(false);
        }
      }
    };

    checkSaved();

    return () => controller.abort();
  }, [verse?.id, loading]);

  // Save or remove verse
  const handleSave = async () => {
    if (!verse?.id || saving || checkingSaved || loading) return;

    if (!localStorage.getItem("access")) {
      onToast?.("Please sign in to save verses.");
      return;
    }

    setSaving(true);

    try {
      const response = await apiFetch(
        saved
          ? `saved-verses/${verse.id}/`
          : "saved-verses/",
        {
          method: saved ? "DELETE" : "POST",
          headers: saved
            ? {}
            : { "Content-Type": "application/json" },
          ...(!saved && {
            body: JSON.stringify({
              verse_id: verse.id,
            }),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update saved verse.");
      }

      const nextState = !saved;
      setSavedId(nextState ? verse.id : null);

      // Let the parent (Home) refresh its saved-verse counter
      onSavedChange?.(nextState);

      onToast?.(
        nextState
          ? "Verse saved to your library"
          : "Verse removed from saved"
      );
    } catch (error) {
      console.error("Save verse error:", error);
      onToast?.(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  // Share verse
  const handleShare = async () => {
    if (!verse) return;

    const text = `${verse.text} — ${verse.reference}\n\nHope & Heaven`;

    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch {
        // User cancelled the share sheet.
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        onToast?.("Verse copied to clipboard");
      } catch {
        onToast?.("Unable to copy verse");
      }
    } else {
      onToast?.("Sharing is not available on this browser");
    }
  };

  const action =
    "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold backdrop-blur-md transition active:scale-95 disabled:opacity-50";

  return (
    <section
      className="relative mx-4 mt-6 flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[30px] bg-[#1D3A2C] bg-cover p-5 text-white shadow-[0_18px_36px_-18px_rgba(20,54,39,0.55)]"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(10,30,21,0.15) 25%, rgba(10,30,21,0.92) 88%), url('${import.meta.env.BASE_URL}home-banner.webp')`,
        backgroundPosition: "90% 30%",
      }}
    >
      <span className="self-start rounded-full bg-black/30 px-3 py-1.5 text-[12px] font-semibold backdrop-blur-md">
        Verse of the day
      </span>

      <div className="pt-40">
        <blockquote className="font-serif text-[21px] leading-[1.45] [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]">
          {loading
            ? "Finding a verse for you..."
            : verse
              ? verse.text
              : "Unable to load the verse. Please try again later."}
        </blockquote>

        {verse && !loading && (
          <cite className="mt-2 block text-[13px] font-medium not-italic text-[#F0D9A4]">
            {verse.reference}
          </cite>
        )}

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={!verse || loading || saving || checkingSaved}
            aria-pressed={saved}
            className={`${action} ${saved ? "bg-white !text-[#174735]" : "bg-white/20 !text-white"}`}
          >
            <i className={`${saved ? "fa-solid" : "fa-regular"} fa-bookmark`} aria-hidden="true" />
            {saving ? "Saving..." : saved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            onClick={handleShare}
            disabled={!verse || loading}
            className={`${action} bg-white/20 !text-white`}
          >
            <i className="fa-solid fa-share-nodes" aria-hidden="true" />
            Share
          </button>
        </div>
      </div>
    </section>
  );
}
