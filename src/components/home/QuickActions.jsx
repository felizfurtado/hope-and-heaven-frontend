export default function QuickActions({ onPray }) {
  return (
    <section className="mx-4 mt-3 pb-2">
      <button
        type="button"
        onClick={onPray}
        className="flex w-full items-center gap-4 rounded-[26px] bg-[#174735] p-4 text-left !text-white transition duration-200 active:scale-[0.98]"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-[18px] text-[#F0D9A4]">
          <i className="fa-solid fa-hands-praying" aria-hidden="true" />
        </span>
        <span className="flex-1">
          <span className="block text-[15px] font-semibold">Prayer Circle</span>
          <span className="block text-[12px] text-white/75">Pray with others</span>
        </span>
        <i className="fa-solid fa-chevron-right text-[12px] text-white/70" aria-hidden="true" />
      </button>
    </section>
  );
}
