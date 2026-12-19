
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
            <div key={item} className="h-[92px] animate-pulse rounded-[22px] bg-[#EDE6D8]" />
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

            return (
              <button
                key={feeling.id}
                type="button"
                onClick={() => onSelect?.(feeling)}
                className={`flex h-[92px] flex-col items-start justify-between rounded-[22px] p-3 text-left transition duration-200 hover:-translate-y-0.5 active:scale-95 ${style.color}`}
              >
                <span className={`grid h-8 w-8 place-items-center rounded-full bg-white/70 text-[15px] ${style.color.split(" ").find((c) => c.startsWith("text-"))}`}>
                  <i className={style.icon} aria-hidden="true" />
                </span>
                <span className="text-[12px] font-semibold leading-tight text-[#14251C]">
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
