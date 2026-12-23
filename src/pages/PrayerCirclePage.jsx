import { useCallback, useState } from "react";
import PrayerHeader from "../ui/PrayerHeader";
import CategoryPick from "../ui/CategoryPick";
import { Btn, Paged } from "../ui/ui";
import PrayerCard from "../components/prayer/PrayerCard";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { listPrayers } from "../services/prayers";

function Feed({ category }) {
  const fetchPage = useCallback((cursor) => listPrayers(cursor, category), [category]);
  const list = usePagedPrayers(fetchPage, 30000);
  return (
    <Paged
      list={list}
      empty={category ? "No requests in this category yet." : "Be the first to ask for prayer."}
      render={(item) => (
        <PrayerCard key={item.id} item={item} onChange={list.updateItem} onRemove={list.removeItem} onBlocked={(id) => { list.removeItem(id); list.retry(); }} />
      )}
    />
  );
}

export default function PrayerCirclePage() {
  const [category, setCategory] = useState("");
  return (
    <>
      <PrayerHeader />
      <div className="body" style={{ gap: 16 }}>
        <Btn to="/prayer-new" kind="gold" icon="pen">Request prayer</Btn>
        <CategoryPick all label="Filter requests by category" value={category} onChange={setCategory} />
        <Feed key={category} category={category} />
      </div>
    </>
  );
}
