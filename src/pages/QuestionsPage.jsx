
import { useEffect, useState } from "react";
import BottomNav from "../components/common/BottomNav";
import { apiFetch } from "../services/api";
import emotionStyles from "../data/emotionStyles.json";
import InnerPageHeader from "../components/layout/InnerPageHeader";

export default function QuestionsPage({
  feeling,
  situation,
  onNavigate,
}) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const emotionName = feeling?.name || "Sadness";
  const subtopicName = situation?.title || "";
  const situationId = situation?.id;

  const style = emotionStyles[emotionName] || {
    icon: "fa-solid fa-leaf",
    color: "bg-[#E6EEE7] text-[#416C4B]",
  };

  useEffect(() => {
    if (!situationId) return;

    let cancelled = false;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch(
          `situations/${situationId}/questions/`
        );

        if (!response.ok) {
          throw new Error("Unable to load questions.");
        }

        const data = await response.json();

        if (!cancelled) {
          setQuestions(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchQuestions();

    return () => {
      cancelled = true;
    };
  }, [situationId, reloadKey]);

  const handleSelect = (question) => {
    onNavigate?.("reflection", {
      feelingId: feeling?.id,
      feelingName: emotionName,
      situationId,
      situationTitle: subtopicName,
      questionId: question.id,
    });
  };

  return (
    <main className="hh-page hh-questions relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] text-[#1D211D] shadow-[0_10px_45px_rgba(0,0,0,0.10)]">

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-[90px] -top-[120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,173,85,0.20),transparent_68%)]" />

      {/* Header */}
      <InnerPageHeader
  onBack={() => onNavigate("subtopics")}
  backLabel="Back to situations"
/>

      {/* Page heading */}
      <section className="hh-title relative px-[22px] pb-5 pt-5">
        <span className="mb-[10px] block text-[10.5px] font-semibold uppercase tracking-[2px] text-[#174735]">
          {emotionName} / Your situation
        </span>

        <div className="mb-5 flex items-center gap-3">
          <div
            className={`grid h-[48px] w-[48px] shrink-0 place-items-center rounded-[16px] text-[21px] ${style.color}`}
          >
            <i className={style.icon} />
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[1.2px] text-[#A7864C]">
              Your situation
            </p>

            <h1 className="font-serif text-[19px] font-medium leading-tight">
              {subtopicName}
            </h1>
          </div>
        </div>

        <div className="my-4 h-[2px] w-[34px] rounded-full bg-[#D8AD55]" />

        <h2 className="font-serif text-[27px] font-medium leading-[1.2]">
          Let's understand <em className="font-normal">your heart.</em>
        </h2>

        <p className="mt-3 text-[13.5px] leading-[1.65] text-[#77766E]">
          Take a moment with these questions. Tap the one that best
          reflects what you're experiencing right now.
        </p>
      </section>

      {/* Question count */}
      <div className="hh-count flex items-center justify-between px-[22px] pb-3 pt-2">
        <span className="text-[12px] text-[#77766E]">
          {loading || error
            ? "Questions"
            : `${questions.length} ${
                questions.length === 1 ? "question" : "questions"
              }`}
        </span>

        <span className="text-[10px] font-semibold uppercase tracking-[1.2px] text-[#A7864C]">
          Tap one
        </span>
      </div>

      {/* Loading */}
      {loading && (
        <div className="hh-list space-y-3 px-[22px]">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-[84px] animate-pulse rounded-[19px] border border-[#EAE3D5] bg-[#FFFCF5]"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="px-[22px]">
          <div className="rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] p-6 text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E6EEE7] text-[#416C4B]">
              <i className="fa-solid fa-circle-exclamation text-lg" />
            </div>

            <p className="text-sm text-[#77766E]">{error}</p>

            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="mt-4 rounded-full bg-[#174735] px-5 py-2 text-xs font-semibold !text-white transition hover:bg-[#103629]"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Questions */}
      {!loading && !error && (questions.length > 0 ? (
        <section className="hh-list space-y-3 px-[22px]">
          {questions.map((question, index) => {
            return (
              <button
                key={question.id}
                type="button"
                onClick={() => handleSelect(question)}
                className="group flex w-full items-center gap-3 rounded-[19px] border border-[#EAE3D5] bg-[#FFFCF5] p-4 text-left transition duration-200 hover:-translate-y-[2px] hover:border-[#C6BDAA] hover:shadow-[0_8px_18px_rgba(35,50,37,0.07)] active:scale-[0.99]"
                style={{
                  animation: `rise 0.45s ease ${index * 0.04}s both`,
                }}
              >
                <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#F3EEE3] text-[11px] font-semibold text-[#A7864C]">
                  {String(question.number ?? index + 1).padStart(2, "0")}
                </span>

                <span className="flex-1 font-reading text-[15px] font-medium leading-[1.6] text-[#1D211D]">
                  {question.text}
                </span>

                <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-[#F7F2E8] text-[11px] text-[#77766E] transition group-hover:translate-x-1 group-hover:bg-[#E6EEE7] group-hover:text-[#174735]">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </button>
            );
          })}
        </section>
      ) : (
        <div className="mx-[22px] rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] px-6 py-10 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#E6EEE7] text-[#416C4B]">
            <i className="fa-regular fa-comment-dots text-xl" />
          </div>

          <h3 className="font-serif text-[20px] text-[#1D211D]">
            No questions yet.
          </h3>

          <p className="mx-auto mt-2 max-w-[240px] text-[12px] leading-relaxed text-[#77766E]">
            We're still preparing questions for this situation. Please
            check back soon.
          </p>
        </div>
      ))}

      {/* Gentle note */}
      <div className="hh-note mx-[22px] mt-7 flex items-start gap-3 rounded-[18px] bg-[#E6EEE7] p-4">
        <i className="fa-solid fa-heart mt-1 text-[14px] text-[#416C4B]" />

        <p className="text-[11.5px] leading-[1.65] text-[#416C4B]">
          Tap the question that feels closest to your heart. There's no
          rush, and no wrong answer.
        </p>
      </div>

      <BottomNav
        activePage="explore"
        onNavigate={onNavigate}
      />
    </main>
  );
}
