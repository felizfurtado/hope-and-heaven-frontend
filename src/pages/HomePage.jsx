import { useEffect, useState } from "react";

import Header from "../components/layout/Header";
import EmotionPicker from "../components/home/EmotionPicker";
import VerseCard from "../components/home/VerseCard";
import QuickActions from "../components/home/QuickActions";
import BottomNav from "../components/common/BottomNav";
import { apiFetch, apiUrl } from "../services/api";

export default function HomePage({ user, onNavigate }) {
  const [toast, setToast] = useState("");

  const [dailyVerse, setDailyVerse] = useState(null);
  const [verseLoading, setVerseLoading] = useState(true);

  const [savedCount, setSavedCount] = useState(0);

  // Fetch random Bible verse from Django
  useEffect(() => {
    const controller = new AbortController();

    const fetchDailyVerse = async () => {
      try {
        setVerseLoading(true);

        const response = await fetch(
          apiUrl("bible/random-verse/"),
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Bible verse");
        }

        const data = await response.json();
        setDailyVerse(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Verse loading error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setVerseLoading(false);
        }
      }
    };

    fetchDailyVerse();

    return () => controller.abort();
  }, []);

  // Saved count (verses and passages). Bumped after saving or removing.
  const [savedVersion, setSavedVersion] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem("access")) return;
    let cancelled = false;

    const count = (path) =>
      apiFetch(path).then((response) =>
        response.ok ? response.json() : Promise.reject(new Error(path))
      );

    Promise.all([count("saved-verses/"), count("saved-passages/")])
      .then(([verses, passages]) => {
        if (!cancelled) setSavedCount(verses.length + passages.length);
      })
      .catch((error) => console.error("Saved count error:", error));

    return () => {
      cancelled = true;
    };
  }, [savedVersion]);

  // Toast
  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      setToast("");
    }, 1800);

    return () => clearTimeout(timeout);
  }, [toast]);

  const showToast = (message) => {
    setToast(message);
  };

  const firstName =
    user?.first_name ||
    user?.full_name?.split(" ")[0] ||
    user?.name?.split(" ")[0] ||
    "there";

  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 17
      ? "Good afternoon"
      : "Good evening";

  const dateLine = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="hh-page hh-home relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] shadow-[0_10px_45px_rgba(0,0,0,0.10)] min-[600px]:my-5 min-[600px]:min-h-[850px] min-[600px]:rounded-[25px]">

      {/* Header */}
      <Header onNavigate={onNavigate} />

      {/* Greeting */}
      <div className="px-5 pt-1 animate-[rise_0.5s_ease_both]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] font-medium text-[#836526]">{dateLine}</p>

          {/* Saved shortcut */}
          <button
            type="button"
            onClick={() => onNavigate?.("saved")}
            aria-label={`Saved, ${savedCount} ${savedCount === 1 ? "item" : "items"}`}
            className="flex shrink-0 items-center gap-2 rounded-full border border-[#EAE3D5] bg-white px-3.5 py-2 !text-[#14251C] active:scale-95"
          >
            <i className="fa-solid fa-bookmark text-[13px] text-[#B68C52]" aria-hidden="true" />
            <span className="text-[13px] font-semibold">Saved {savedCount}</span>
          </button>
        </div>
        <h1 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.5px] text-[#14251C]">
          {greeting}, {firstName}
        </h1>
      </div>

      <div className="animate-[rise_0.5s_0.05s_ease_both]">
        <VerseCard
          verse={dailyVerse}
          loading={verseLoading}
          onToast={showToast}
          onSavedChange={() => setSavedVersion((n) => n + 1)}
        />
      </div>

      {/* Feelings */}
      <div className="animate-[rise_0.5s_0.1s_ease_both]">
        <EmotionPicker
          onSeeAll={() => onNavigate?.("explore")}
          onSelect={(feeling) => onNavigate?.("subtopics", feeling)}
        />
      </div>

      <div className="animate-[rise_0.5s_0.15s_ease_both]">
        <QuickActions
          onPray={() => onNavigate?.("prayers")}
          onSaints={() => onNavigate?.("saint-stories")}
        />
      </div>

      {/* Bottom navigation */}
      <BottomNav
        activePage="home"
        onNavigate={onNavigate}
      />

      {/* Toast */}
      <div
        className={`fixed bottom-[96px] left-1/2 z-[30] -translate-x-1/2 rounded-full bg-[#103629] px-4 py-[10px] text-[12.5px] text-white transition-all duration-300 ${
          toast
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        {toast}
      </div>

    </main>
  );
}