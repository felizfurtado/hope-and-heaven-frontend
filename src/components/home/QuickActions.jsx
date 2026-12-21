export default function QuickActions({ onPray, onSaints }) {
  return (
    <section className="mx-4 mt-3 space-y-3 pb-2">
      <button
        type="button"
        onClick={onSaints}
        className="flex min-h-[132px] w-full flex-col justify-end rounded-[28px] bg-[#174735] bg-cover bg-center p-4 text-left !text-white active:scale-[0.98]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(10,30,21,0.88), rgba(10,30,21,0.25)), url('${import.meta.env.BASE_URL}saints/st-francis-of-assisi.webp')`,
        }}
      >
        <span className="text-[18px] font-semibold">Saint Stories</span>
        <span className="mt-0.5 text-[13px] text-white/85">Lives of people who kept trusting God</span>
        <span className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#174735]">
          <i className="fa-solid fa-book-open" aria-hidden="true" />
          Read
        </span>
      </button>

      <button
        type="button"
        onClick={onPray}
        className="flex min-h-[132px] w-full flex-col justify-end rounded-[28px] bg-[#174735] bg-cover bg-center p-4 text-left !text-white active:scale-[0.98]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(10,30,21,0.88), rgba(10,30,21,0.2)), url('${import.meta.env.BASE_URL}community-banner.webp')`,
        }}
      >
        <span className="text-[18px] font-semibold">Prayer Circle</span>
        <span className="mt-0.5 text-[13px] text-white/85">Pray with others</span>
        <span className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#174735]">
          <i className="fa-solid fa-hands-praying" aria-hidden="true" />
          Open
        </span>
      </button>
    </section>
  );
}
