
import Header from "../components/layout/Header";
import BottomNav from "../components/common/BottomNav";

const SPACES = [
  ["saint-stories", "fa-book-open", "Saint Stories", "Lives of people who kept trusting God."],
  ["prayers", "fa-hands-praying", "Prayer Circle", "Share a prayer request or pray for others."],
  ["stories", "fa-seedling", "Stories of Hope", "Read and share how God met people in hard seasons."],
];

export default function CommunityPage({ onNavigate }) {
  return (
    <main className="hh-page hh-community relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] text-[#1D211D] shadow-[0_10px_45px_rgba(0,0,0,0.10)]">

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-[90px] -top-[120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,173,85,0.20),transparent_68%)]" />

      {/* Header */}
      <Header onNavigate={onNavigate} />

      {/* Page heading */}
      <section className="hh-title relative animate-[rise_0.6s_ease_both] px-[22px] py-4">
        <span className="mb-[10px] block text-[11px] font-semibold uppercase tracking-[2px] text-[#174735]">
          Connect / Grow / Share
        </span>

        <h1 className="font-serif text-[36px] font-medium leading-[1.08] tracking-[-1px] text-[#174735]">
          Faith is better <em className="font-normal">together.</em>
        </h1>

        <div className="my-4 h-[2px] w-[34px] rounded-full bg-[#D8AD55]" />

        <p className="max-w-[315px] text-[13.5px] leading-[1.65] text-[#68675F]">
          Faith grows when we share, pray and encourage one another.
          Find a space where your heart feels at home.
        </p>
      </section>

      {/* Hero banner */}
      <section className="hh-comm-hero relative mx-[22px] mt-2 h-[220px] overflow-hidden rounded-[24px] border border-[#EAE3D5] bg-[#263F2D] shadow-[0_8px_20px_rgba(35,50,37,0.10)]">

        {/* Background image */}
        <div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage: `url('${import.meta.env.BASE_URL}community-banner.webp')`,
    backgroundPosition: "center",
  }}
/>

        {/* Left-side readability overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#10291F]/80 via-[#10291F]/45 to-transparent" />

        {/* Hero content */}
        <div className="relative z-10 flex h-full max-w-[285px] flex-col justify-center px-5">
          <span className="mb-2 text-[11px] font-semibold uppercase tracking-[2px] text-[#E9D6AD]">
            A place to belong
          </span>

          <h2 className="font-serif text-[29px] font-semibold leading-[1.15] text-[#FFFCF5]">
            You are not alone.
          </h2>

          <p className="mt-2 text-[12px] leading-[1.6] text-white">
            Find people, prayers and experiences that meet you where you are.
          </p>

          
        </div>
      </section>

      {/* Explore heading */}
      <section id="community-spaces" className="hh-comm-spaces px-[22px] pb-3 pt-7">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[1.8px] text-[#836526]">
              Find your space
            </span>

            <h2 className="mt-1 font-serif text-[27px] font-medium text-[#174735]">
              Explore Community
            </h2>
          </div>

        </div>
      </section>

    
      {/* Community spaces */}
      <section className="space-y-3 px-[22px]">
        {SPACES.map(([page, icon, name, text]) => (
          <button
            key={page}
            type="button"
            onClick={() => onNavigate(page)}
            className="flex w-full items-center gap-4 rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] p-5 text-left transition duration-150 active:scale-[0.98] active:bg-[#F3F7F3]"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[15px] bg-[#E6EEE7] text-[20px] text-[#174735]">
              <i className={`fa-solid ${icon}`} aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className="block font-serif text-[18px] font-semibold text-[#174735]">{name}</span>
              <span className="mt-1 block text-[13px] leading-[1.5] text-[#68675F]">{text}</span>
            </span>
            <i className="fa-solid fa-chevron-right text-[12px] text-[#174735]" aria-hidden="true" />
          </button>
        ))}
      </section>

      {/* Inspirational quote */}
      <section className="hh-comm-quote mx-[22px] mt-7 rounded-[22px] border border-[#EAE3D5] bg-[#F0E8D9] px-5 py-6 text-center">
        <i className="fa-solid fa-quote-left text-[20px] text-[#836526]" />

        <p className="mx-auto mt-3 max-w-[310px] font-serif text-[18px] italic leading-[1.55] text-[#343A32]">
          Sometimes, knowing someone else has walked the same road makes
          the journey feel less lonely.
        </p>

        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#B9AE94]" />
          <i className="fa-solid fa-seedling text-[16px] text-[#8A9871]" />
          <span className="h-px w-10 bg-[#B9AE94]" />
        </div>
      </section>

      {/* Bottom navigation */}
      <BottomNav
        activePage="community"
        onNavigate={onNavigate}
      />

    </main>
  );
}
