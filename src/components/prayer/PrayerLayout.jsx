import BottomNav from "../common/BottomNav";
import InnerPageHeader from "../layout/InnerPageHeader";

// Page frame shared by the Prayer Circle screens.
export default function PrayerLayout({
  eyebrow,
  title,
  intro,
  onBack,
  backLabel,
  onNavigate,
  children,
}) {
  return (
    <main className="hh-page hh-prayer relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] text-[#1D211D] shadow-[0_10px_45px_rgba(0,0,0,0.10)]">
      <div className="pointer-events-none absolute -right-[90px] -top-[120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,173,85,0.20),transparent_68%)]" />

      <InnerPageHeader onBack={onBack} backLabel={backLabel} />

      <section className="hh-title relative animate-[rise_0.6s_ease_both] px-[22px] pb-5 pt-4">
        <span className="mb-[10px] block text-[10.5px] font-semibold uppercase tracking-[2px] text-[#174735]">
          {eyebrow}
        </span>
        <h1 className="font-serif text-[29px] font-medium leading-[1.2] text-[#174735]">
          {title}
        </h1>
        <div className="my-4 h-[2px] w-[34px] rounded-full bg-[#D8AD55]" />
        {intro && (
          <p className="max-w-[315px] text-[13.5px] leading-[1.65] text-[#77766E]">
            {intro}
          </p>
        )}
      </section>

      {children}

      <BottomNav activePage="community" onNavigate={onNavigate} />
    </main>
  );
}
