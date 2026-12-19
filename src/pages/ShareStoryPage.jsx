import { useEffect, useState } from "react";
import CategoryChips from "../components/community/CategoryChips";
import PrayerLayout from "../components/prayer/PrayerLayout";
import {
  SAINTS,
  createSaintStory,
  createStory,
  saintImage,
} from "../services/community";

const FIELD =
  "w-full rounded-[18px] border border-[#EAE3D5] bg-[#FFFCF5] p-4 text-[16px] font-normal text-[#263F32] focus:border-[#174735] focus:outline-none";

const EMPTY = {
  title: "",
  text: "",
  category: "other",
  is_anonymous: false,
  saint_name: "",
  saint_slug: "",
};

const nameFrom = (slug) =>
  `St. ${slug
    .slice(3)
    .split("-")
    .map((word) =>
      ["of", "the"].includes(word) ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join(" ")}`;

// kind: "hope" or "saint". The draft is kept on the phone until it is posted,
// so a long story isn't lost if the page is closed.
export default function ShareStoryPage({ kind, onNavigate }) {
  const saint = kind === "saint";
  const back = saint ? "saint-stories" : "stories";
  const draftKey = `hh-draft-${kind}`;
  const max = saint ? 20000 : 10000;

  const [form, setForm] = useState(() => {
    try {
      return { ...EMPTY, ...JSON.parse(localStorage.getItem(draftKey)) };
    } catch {
      return EMPTY;
    }
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(draftKey, JSON.stringify(form));
  }, [draftKey, form]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const ready =
    form.title.trim() && form.text.trim() && (!saint || form.saint_name.trim());

  const submit = async (event) => {
    event.preventDefault();
    if (!ready || sending) return;
    setSending(true);
    setError("");

    const common = { title: form.title.trim(), text: form.text.trim() };
    try {
      const result = saint
        ? await createSaintStory({
            ...common,
            saint_name: form.saint_name.trim(),
            saint_slug: form.saint_slug,
          })
        : await createStory({
            ...common,
            category: form.category,
            is_anonymous: form.is_anonymous,
          });
      localStorage.removeItem(draftKey);
      onNavigate(result.show_crisis_help ? "prayer-help" : back);
    } catch (err) {
      if (err.data?.show_crisis_help) {
        onNavigate("prayer-help");
        return;
      }
      setError(err.message);
      setSending(false);
    }
  };

  // Picking a portrait also fills in the name.
  const pickSaint = (slug) =>
    setForm((f) => ({
      ...f,
      saint_slug: slug,
      saint_name: slug ? nameFrom(slug) : f.saint_name,
    }));

  return (
    <PrayerLayout
      eyebrow={saint ? "Saint Stories" : "Stories of Hope"}
      title={saint ? "Add a saint story" : "Share your story"}
      onBack={() => onNavigate(back)}
      backLabel="Back to stories"
      onNavigate={onNavigate}
    >
      <form onSubmit={submit} className="space-y-4 px-[22px]">
        {saint && (
          <>
            <label className="block text-[13px] font-semibold text-[#174735]">
              Portrait (optional)
              <span className="mt-2 flex items-center gap-3">
                {form.saint_slug && (
                  <img
                    src={saintImage(form.saint_slug)}
                    alt=""
                    className="h-16 w-12 rounded-[8px] object-cover"
                  />
                )}
                <select
                  value={form.saint_slug}
                  onChange={(e) => pickSaint(e.target.value)}
                  className={FIELD}
                >
                  <option value="">No picture</option>
                  {SAINTS.map((slug) => (
                    <option key={slug} value={slug}>
                      {nameFrom(slug)}
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <label className="block text-[13px] font-semibold text-[#174735]">
              Saint's name
              <input
                value={form.saint_name}
                onChange={(e) => set("saint_name", e.target.value)}
                maxLength={80}
                className={`${FIELD} mt-2`}
              />
            </label>
          </>
        )}

        <label className="block text-[13px] font-semibold text-[#174735]">
          Title
          <input
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            maxLength={120}
            placeholder="Give your story a title"
            className={`${FIELD} mt-2 font-serif`}
          />
        </label>

        <label className="block text-[13px] font-semibold text-[#174735]">
          {saint ? "Story" : "Your story"}
          <textarea
            value={form.text}
            onChange={(e) => set("text", e.target.value)}
            maxLength={max}
            rows={14}
            placeholder={
              saint
                ? "Write the story here"
                : "What happened, and where did you find hope?"
            }
            className={`${FIELD} mt-2 resize-y font-reading leading-[1.8]`}
          />
          <span className="mt-1 block text-right text-[12px] font-normal text-[#68675F]">
            {form.text.length.toLocaleString()} / {max.toLocaleString()}
          </span>
        </label>

        {!saint && (
          <>
            <div>
              <p className="mb-2 text-[13px] font-semibold text-[#174735]">
                Category
              </p>
              <CategoryChips
                label="Story category"
                value={form.category}
                onChange={(value) => set("category", value)}
              />
            </div>

            <label className="flex items-center gap-3 rounded-[18px] border border-[#EAE3D5] bg-[#FFFCF5] p-4 text-[13px] text-[#263F32]">
              <input
                type="checkbox"
                checked={form.is_anonymous}
                onChange={(e) => set("is_anonymous", e.target.checked)}
                className="h-5 w-5 accent-[#174735]"
              />
              Post anonymously. Others will see "Someone".
            </label>

            <p className="text-center text-[12px] leading-[1.6] text-[#68675F]">
              Your story appears as soon as you post it. Please leave out other
              people's private details.
            </p>
          </>
        )}

        {error && (
          <p role="alert" className="text-center text-[12.5px] text-[#9A4A3A]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!ready || sending}
          className="flex h-[52px] w-full items-center justify-center rounded-full bg-[#174735] text-[13px] font-semibold !text-white disabled:opacity-50"
        >
          {sending ? "Posting..." : "Post story"}
        </button>
      </form>
    </PrayerLayout>
  );
}
