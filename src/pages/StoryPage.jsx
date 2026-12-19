import { useEffect, useState } from "react";
import DeleteButton from "../components/community/DeleteButton";
import HeldNotice from "../components/community/HeldNotice";
import PrayerLayout from "../components/prayer/PrayerLayout";
import timeAgo from "../components/prayer/timeAgo";
import {
  categoryLabel,
  deleteSaintStory,
  deleteStory,
  getSaintStory,
  getStory,
  publishStory,
  reportStory,
  saintImage,
} from "../services/community";

// The reading page for one story.
export default function StoryPage({ kind, id, onNavigate }) {
  const saint = kind === "saint";
  const back = saint ? "saint-stories" : "stories";
  const [story, setStory] = useState(null);
  const [error, setError] = useState("");
  const [reported, setReported] = useState("");

  useEffect(() => {
    let cancelled = false;
    (saint ? getSaintStory : getStory)(id)
      .then((data) => {
        if (!cancelled) setStory(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [saint, id]);

  const remove = async () => {
    await (saint ? deleteSaintStory : deleteStory)(id);
    onNavigate(back);
  };

  const publish = async () => {
    await publishStory(id);
    setStory((current) => ({ ...current, state: "" }));
  };

  const report = () =>
    reportStory(id, "Reported from the story page")
      .then(() => setReported("Thank you, we'll look at it."))
      .catch((err) => setReported(err.message));

  return (
    <PrayerLayout
      eyebrow={saint ? "Saint Stories" : "Stories of Hope"}
      title={story?.title || (error ? "Story" : "Loading...")}
      onBack={() => onNavigate(back)}
      backLabel="Back to stories"
      onNavigate={onNavigate}
    >
      <div className="px-[22px]">
        {error && (
          <p role="alert" className="text-center text-[13px] text-[#68675F]">
            {error}
          </p>
        )}

        {story && (
          <article>
            {saint && story.saint_slug && (
              <img
                src={saintImage(story.saint_slug)}
                alt={story.saint_name}
                className="mx-auto mb-5 h-[300px] w-[220px] rounded-t-full rounded-b-[14px] object-cover object-[center_15%]"
              />
            )}

            <p className="mb-4 text-[12px] leading-[2] text-[#68675F]">
              <span className="mr-2 rounded-full bg-[#E6EEE7] px-3 py-1 font-semibold text-[#174735]">
                {saint ? story.saint_name : categoryLabel(story.category)}
              </span>
              {!saint && `${story.name} · `}
              {timeAgo(story.created_at)} · {story.minutes} min read
            </p>

            <div className="whitespace-pre-line break-words rounded-[24px] border border-[#EAE3D5] bg-[#FFFCF5] px-5 py-6 font-reading text-[17px] leading-[1.9] text-[#1F3328]">
              {story.text}
            </div>

            <HeldNotice state={story.state} onPublish={saint ? null : publish} />

            <div className="mt-4 flex items-center justify-between gap-3">
              {story.can_delete ? <DeleteButton onDelete={remove} /> : <span />}
              {!saint && !story.is_mine && !reported && (
                <button
                  type="button"
                  onClick={report}
                  className="bg-transparent py-2 text-[12px] !text-[#68675F] underline"
                >
                  Report this story
                </button>
              )}
              {reported && (
                <p role="status" className="text-[12px] text-[#416C4B]">
                  {reported}
                </p>
              )}
            </div>
          </article>
        )}
      </div>
    </PrayerLayout>
  );
}
