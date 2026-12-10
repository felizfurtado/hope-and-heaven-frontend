import PrayerCard from "../components/prayer/PrayerCard";
import PrayerLayout from "../components/prayer/PrayerLayout";
import PrayerList from "../components/prayer/PrayerList";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { listPrayers } from "../services/prayers";

export default function PrayerCirclePage({ onNavigate }) {
  const list = usePagedPrayers(listPrayers);
  const openHelp = () => onNavigate("prayer-help");

  return (
    <PrayerLayout
      eyebrow="Community"
      title="Prayer Circle"
      intro="Share what is on your heart, or pause to pray for someone else."
      onBack={() => onNavigate("community")}
      backLabel="Back to community"
      onNavigate={onNavigate}
    >
      <div className="px-[22px] pb-5">
        <button
          type="button"
          onClick={() => onNavigate("prayer-new")}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#174735] text-[13px] font-semibold !text-white"
        >
          <i className="fa-solid fa-pen text-[11px]" />
          Share a prayer request
        </button>

        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate("prayer-mine")}
            className="bg-transparent py-1 text-[12px] font-semibold !text-[#174735]"
          >
            My requests
          </button>
          <button
            type="button"
            onClick={openHelp}
            className="bg-transparent py-1 text-[12px] underline !text-[#174735]"
          >
            Need help now?
          </button>
        </div>
      </div>

      <PrayerList
        list={list}
        emptyText="Be the first to share a prayer request"
        renderItem={(item) => (
          <PrayerCard
            key={item.id}
            item={item}
            onChange={list.updateItem}
            onHelp={openHelp}
          />
        )}
      />
    </PrayerLayout>
  );
}
