
import { useEffect, useState } from "react";
import { apiUrl } from "../../services/api";
import emotionStyles from "../../data/emotionStyles.json";

export default function EmotionPicker({ onSeeAll, onSelect }) {
  const [feelings, setFeelings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchFeelings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(apiUrl("feelings/"), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load feelings.");
        }

        const data = await response.json();
        setFeelings(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Couldn't load feelings. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFeelings();

    return () => controller.abort();
  }, []);

  return (
    <section className="px-5 pt-6">
      <div className="mb-3 flex items-baseline justify-between">
        <p className="text-[16px] font-semibold text-[#14251C]">
          How is your heart today?
        </p>
        <button
          type="button"
          onClick={onSeeAll}
          className="bg-transparent py-1 text-[13px] font-semibold !text-[#174735]"
        >
          See all
        </button>
      </div>

      {loading && (
        <div className="grid grid-cols-3 gap-2.5">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="h-[118px] animate-pulse rounded-[22px] bg-[#EDE6D8]" />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-[22px] bg-white p-4 text-center">
          <p className="text-sm text-[#68675F]">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-2 bg-transparent text-sm font-semibold !text-[#174735]"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && feelings.length > 0 && (
        <div className="grid grid-cols-3 gap-2.5">
          {feelings.map((feeling) => {
            const style = emotionStyles[feeling.name] || {
              icon: "fa-solid fa-leaf",
              color: "bg-[#E6EEE7] text-[#416C4B]",
            };

            const slug = feeling.name.toLowerCase().replace(/\s+/g, "-");

            return (
              <button
                key={feeling.id}
                type="button"
                onClick={() => onSelect?.(feeling)}
                className="relative flex h-[118px] items-end overflow-hidden rounded-[22px] bg-[#2F5143] p-2.5 text-left shadow-[0_10px_20px_-14px_rgba(20,54,39,0.6)] active:scale-95"
              >
                {/* A feeling without a picture keeps the plain green tile. */}
                <img
                  src={`${import.meta.env.BASE_URL}feelings/${slug}.webp`}
                  alt=""
                  onError={(event) => event.currentTarget.remove()}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#0A1E15]/90 via-[#0A1E15]/25 to-transparent" />
                <span className="absolute left-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/85 text-[13px] text-[#174735]">
                  <i className={style.icon} aria-hidden="true" />
                </span>
                <span className="relative text-[12.5px] font-semibold leading-tight text-white">
                  {feeling.name}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {!loading && !error && feelings.length === 0 && (
        <p className="py-5 text-center text-sm text-[#68675F]">
          No feelings available right now.
        </p>
      )}
    </section>
  );
}
