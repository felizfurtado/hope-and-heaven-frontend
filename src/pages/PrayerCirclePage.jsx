import { useCallback, useState } from "react";
import CategoryChips from "../components/community/CategoryChips";
import BottomNav from "../components/common/BottomNav";
import InnerPageHeader from "../components/layout/InnerPageHeader";
import PrayerCard from "../components/prayer/PrayerCard";
import PrayerList from "../components/prayer/PrayerList";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { listPrayers } from "../services/prayers";

// Re-mounted when the category changes, so each filter loads afresh.
function Feed({ category, onHelp }) {
  const fetchPage = useCallback(
    (cursor) => listPrayers(cursor, category),
    [category]
  );
  const list = usePagedPrayers(fetchPage, 30000); // checks for changes every 30s

  return (
    <>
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
        emptyText={
          category
            ? "No prayers in this category yet"
            : "Be the first to share a prayer request"
        }
        renderItem={(item) => (
          <PrayerCard
            key={item.id}
            item={item}
            onChange={list.updateItem}
            onRemove={list.removeItem}
            onHelp={onHelp}
          />
        )}
      />
    </>
  );
}

export default function PrayerCirclePage({ onNavigate }) {
  const [category, setCategory] = useState("");
  const openHelp = () => onNavigate("prayer-help");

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

      <h2 className="mb-3 px-[22px] font-serif text-[17px] font-semibold text-[#1D211D]">
        Recent prayers
      </h2>

      <CategoryChips
        all
        label="Filter prayers by category"
        value={category}
        onChange={setCategory}
      />

      <Feed key={category} category={category} onHelp={openHelp} />

      <BottomNav activePage="community" onNavigate={onNavigate} />
    </main>
  );
}
