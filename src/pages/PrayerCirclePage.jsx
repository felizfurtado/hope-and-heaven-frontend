import { useEffect, useState } from "react";
import BottomNav from "../components/common/BottomNav";
import InnerPageHeader from "../components/layout/InnerPageHeader";
import PrayerCard from "../components/prayer/PrayerCard";
import PrayerList from "../components/prayer/PrayerList";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { getReviewSummary, listPrayers } from "../services/prayers";

export default function PrayerCirclePage({ onNavigate }) {
  const list = usePagedPrayers(listPrayers, 30000); // checks for changes every 30s
  const openHelp = () => onNavigate("prayer-help");

  // Only moderators (the server decides) get a count here.
  const [review, setReview] = useState({ can_moderate: false, pending: 0 });

  useEffect(() => {
    let cancelled = false;
    getReviewSummary()
      .then((data) => {
        if (!cancelled && data) setReview(data);
      })
      .catch(() => {}); // the banner is optional
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="hh-page hh-prayer relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] text-[#1D211D] shadow-[0_10px_45px_rgba(0,0,0,0.10)]">
      <InnerPageHeader
        onBack={() => onNavigate("community")}
        backLabel="Back to community"
      />

      {/* Title row */}
      <div className="flex items-end justify-between px-[22px] pb-4 pt-1">
        <div>
          <span className="block text-[11px] font-semibold uppercase tracking-[2px] text-[#174735]">
            Community
          </span>
          <h1 className="font-serif text-[28px] font-medium leading-[1.2] text-[#174735]">
            Prayer Circle
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("prayer-mine")}
            aria-label="My requests"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#EAE3D5] bg-[#FFFCF5] text-[14px] !text-[#174735] active:scale-95"
          >
            <i className="fa-regular fa-user" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={openHelp}
            aria-label="Need help now?"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#EAE3D5] bg-[#FFFCF5] text-[14px] !text-[#174735] active:scale-95"
          >
            <i className="fa-solid fa-phone" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Intro card */}
      <section className="px-[22px] pb-4">
        <div className="flex items-center justify-between rounded-[22px] bg-[#174735] px-5 py-5 text-white">
          <div>
            <p className="font-serif text-[20px]">Pray for someone today.</p>
            <p className="mt-1 max-w-[210px] text-[12px] leading-5 text-white/70">
              Share what is on your heart, or pause to pray for others.
            </p>
          </div>
          <div className="flex h-[47px] w-[47px] shrink-0 items-center justify-center rounded-full bg-white/10">
            <i
              className="fa-solid fa-hands-praying text-[21px] text-[#E8D5A8]"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Moderator shortcut (Felix) */}
      {review.can_moderate && (
        <div className="px-[22px] pb-4">
          <button
            type="button"
            onClick={() => onNavigate("prayer-review")}
            className="flex w-full items-center gap-3 rounded-[18px] border border-[#D8AD55]/60 bg-[#F6ECD3] px-4 py-3 text-left"
          >
            <i
              className="fa-solid fa-shield-heart text-[18px] text-[#8A6D35]"
              aria-hidden="true"
            />
            <span className="flex-1 text-[13px] font-semibold text-[#5E4A22]">
              Review prayers
              <span className="block text-[12px] font-normal text-[#8A6D35]">
                {review.pending === 0
                  ? "Nothing waiting"
                  : `${review.pending} waiting for approval`}
              </span>
            </span>
            {review.pending > 0 && (
              <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#174735] px-1.5 text-[12px] font-bold text-white">
                {review.pending}
              </span>
            )}
            <i
              className="fa-solid fa-chevron-right text-[12px] text-[#8A6D35]"
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* Share button */}
      <div className="px-[22px] pb-5">
        <button
          type="button"
          onClick={() => onNavigate("prayer-new")}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#174735] text-[13px] font-semibold !text-white active:scale-[0.99]"
        >
          <i className="fa-solid fa-pen text-[12px]" aria-hidden="true" />
          Share a prayer request
        </button>
      </div>

      <div className="mb-3 flex items-center justify-between px-[22px]">
        <h2 className="font-serif text-[17px] font-semibold text-[#1D211D]">
          Recent prayers
        </h2>
        {!list.loading && !list.error && (
          <span className="text-[11px] text-[#6B6A60]">
            {list.items.length}{list.hasMore ? "+" : ""}{" "}
            {list.items.length === 1 && !list.hasMore ? "prayer" : "prayers"}
          </span>
        )}
      </div>

      {list.newCount > 0 && (
        <div className="sticky top-3 z-10 flex justify-center pb-3">
          <button
            type="button"
            onClick={list.showNew}
            className="rounded-full bg-[#174735] px-4 py-2 text-[12px] font-semibold !text-white shadow-lg active:scale-95"
          >
            <i className="fa-solid fa-arrow-up mr-1.5" aria-hidden="true" />
            {list.newCount} new {list.newCount === 1 ? "prayer" : "prayers"}
          </button>
        </div>
      )}

      <PrayerList
        list={list}
        emptyText="Be the first to share a prayer request"
        renderItem={(item) => (
          <PrayerCard
            key={item.id}
            item={item}
            onChange={list.updateItem}
            onHelp={openHelp}
          />
        )}
      />

      <BottomNav activePage="community" onNavigate={onNavigate} />
    </main>
  );
}
