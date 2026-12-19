import { useState } from "react";
import CategoryChips from "../components/community/CategoryChips";
import PrayerLayout from "../components/prayer/PrayerLayout";
import { createPrayer } from "../services/prayers";

const MAX = 500;

export default function SharePrayerPage({ onNavigate }) {
  const [text, setText] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [category, setCategory] = useState("other");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!text.trim() || sending) return;

    setSending(true);
    setError("");

    try {
      const result = await createPrayer(text.trim(), anonymous, category);

      if (result.show_crisis_help) {
        onNavigate("prayer-help");
        return;
      }
      setSent(true);
    } catch (err) {
      // The crisis check can also trigger on a request that was refused.
      if (err.data?.show_crisis_help) {
        onNavigate("prayer-help");
        return;
      }
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <PrayerLayout
      eyebrow="Prayer Circle"
      title="Share a prayer request"
      onBack={() => onNavigate("prayers")}
      backLabel="Back to Prayer Circle"
      onNavigate={onNavigate}
    >
      {sent ? (
        <div className="px-[22px]">
          <div
            role="status"
            className="rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] p-6 text-center"
          >
            <i className="fa-solid fa-hands-praying mb-3 text-[24px] text-[#174735]" />
            <p className="font-serif text-[19px] leading-[1.5] text-[#174735]">
              Thank you. Your request is now in the Prayer Circle.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("prayers")}
              className="mt-5 rounded-full bg-[#174735] px-6 py-3 text-[12px] font-semibold !text-white"
            >
              Back to Prayer Circle
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="px-[22px]">
          <label htmlFor="prayer-text" className="sr-only">
            Your prayer request
          </label>
          <textarea
            id="prayer-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={MAX}
            rows={7}
            placeholder="What would you like us to pray for?"
            className="w-full resize-none rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] p-4 font-reading text-[16px] leading-[1.7] text-[#263F32] focus:border-[#174735] focus:outline-none"
          />
          <p className="mt-1 text-right text-[12px] text-[#68675F]">
            {text.length} / {MAX}
          </p>

          <p className="mb-2 mt-3 text-[13px] font-semibold text-[#174735]">
            Category
          </p>
          <CategoryChips
            label="Prayer category"
            value={category}
            onChange={setCategory}
          />

          <label className="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-[18px] border border-[#EAE3D5] bg-[#FFFCF5] p-4">
            <span>
              <span className="block text-[13px] font-semibold text-[#174735]">
                Post anonymously
              </span>
              <span className="mt-1 block text-[12px] text-[#68675F]">
                Others will see "Someone" instead of your name.
              </span>
            </span>
            <input
              type="checkbox"
              role="switch"
              checked={anonymous}
              onChange={(event) => setAnonymous(event.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="relative h-[26px] w-[46px] shrink-0 rounded-full bg-[#D8CFBC] transition after:absolute after:left-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:bg-[#174735] peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#174735]"
            />
          </label>

          <p className="mt-4 text-center text-[12px] leading-[1.6] text-[#68675F]">
            Your request appears as soon as you share it.
          </p>

          {error && (
            <p role="alert" className="mt-3 text-center text-[12.5px] text-[#9A4A3A]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!text.trim() || sending}
            className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-[#174735] text-[13px] font-semibold !text-white disabled:opacity-50"
          >
            {sending ? "Sending..." : "Share request"}
          </button>
        </form>
      )}
    </PrayerLayout>
  );
}
