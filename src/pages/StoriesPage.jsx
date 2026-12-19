import { useCallback, useEffect, useState } from "react";
import CategoryChips from "../components/community/CategoryChips";
import PrayerLayout from "../components/prayer/PrayerLayout";
import PrayerList from "../components/prayer/PrayerList";
import timeAgo from "../components/prayer/timeAgo";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import {
  categoryLabel,
  getCommunityMe,
  listSaintStories,
  listStories,
  saintImage,
} from "../services/community";

function StoryCard({ item, saint, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="block w-full overflow-hidden rounded-[24px] border border-[#EAE3D5] bg-[#FFFCF5] text-left shadow-[0_6px_18px_rgba(35,50,37,0.06)] transition active:scale-[0.98]"
    >
      {saint && item.saint_slug && (
        <img
          src={saintImage(item.saint_slug)}
          alt=""
          loading="lazy"
          className="h-[180px] w-full object-cover object-[center_20%]"
        />
      )}

      <span className="block p-5">
        <span className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-[#E6EEE7] px-3 py-1 text-[11px] font-semibold text-[#174735]">
            {saint ? item.saint_name : categoryLabel(item.category)}
          </span>
          <span className="text-[11px] text-[#68675F]">
            {item.minutes} min read
          </span>
        </span>

        <span className="mt-3 block break-words font-serif text-[21px] font-semibold leading-[1.3] text-[#174735]">
          {item.title}
        </span>
        <span className="mt-2 line-clamp-4 break-words font-reading text-[14px] leading-[1.75] text-[#3D4A40]">
          {item.excerpt}
        </span>

        <span className="mt-4 flex items-center justify-between border-t border-[#EAE3D5] pt-3 text-[12px] text-[#68675F]">
          <span>
            {!saint && `${item.name} · `}
            {timeAgo(item.created_at)}
          </span>
          <span className="font-semibold text-[#174735]">
            Read <i className="fa-solid fa-arrow-right ml-1" aria-hidden="true" />
          </span>
        </span>

        {item.state && (
          <span className="mt-3 block rounded-[12px] bg-[#F6ECD3] px-3 py-2 text-[12px] text-[#5E4A22]">
            Not public. Open it to publish or delete.
          </span>
        )}
      </span>
    </button>
  );
}

function StoryList({ kind, category, onNavigate }) {
  const saint = kind === "saint";
  const fetchPage = useCallback(
    (cursor) =>
      saint ? listSaintStories(cursor) : listStories(cursor, category),
    [saint, category]
  );
  const list = usePagedPrayers(fetchPage);

  let emptyText = "Be the first to share your story";
  if (category) emptyText = "No stories in this category yet";
  if (saint) emptyText = "Saint stories are coming soon";

  return (
    <PrayerList
      list={list}
      emptyText={emptyText}
      renderItem={(item) => (
        <StoryCard
          key={item.id}
          item={item}
          saint={saint}
          onOpen={() =>
            onNavigate(saint ? "saint-story" : "story", { storyId: item.id })
          }
        />
      )}
    />
  );
}

// kind: "hope" (anyone can post) or "saint" (Felix and the admin post).
export default function StoriesPage({ kind, onNavigate }) {
  const saint = kind === "saint";
  const [category, setCategory] = useState("");
  const [canModerate, setCanModerate] = useState(false);

  useEffect(() => {
    if (!saint) return undefined;
    let cancelled = false;
    getCommunityMe()
      .then((data) => {
        if (!cancelled) setCanModerate(Boolean(data?.can_moderate));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [saint]);

  return (
    <PrayerLayout
      eyebrow="Community"
      title={saint ? "Saint Stories" : "Stories of Hope"}
      intro={
        saint
          ? "Lives of people who kept trusting God, one story at a time."
          : "Real stories of how God met people in hard seasons."
      }
      onBack={() => onNavigate("community")}
      backLabel="Back to community"
      onNavigate={onNavigate}
    >
      {(!saint || canModerate) && (
        <div className="px-[22px] pb-5">
          <button
            type="button"
            onClick={() => onNavigate(saint ? "saint-story-new" : "story-new")}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#174735] text-[13px] font-semibold !text-white active:scale-[0.99]"
          >
            <i className="fa-solid fa-feather-pointed" aria-hidden="true" />
            {saint ? "Add a saint story" : "Share your story"}
          </button>
        </div>
      )}

      {!saint && (
        <CategoryChips
          all
          label="Filter stories by category"
          value={category}
          onChange={setCategory}
        />
      )}

      <StoryList
        key={category}
        kind={kind}
        category={category}
        onNavigate={onNavigate}
      />
    </PrayerLayout>
  );
}
