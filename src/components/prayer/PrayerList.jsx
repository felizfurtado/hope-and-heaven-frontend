// Loading, error, empty and "Load more" states around a list of prayers.
export default function PrayerList({ list, emptyText, renderItem, flush = false }) {
  if (list.loading) {
    return (
      <div className="space-y-3 px-[22px]" aria-label="Loading">
        {[1, 2, 3].map((key) => (
          <div
            key={key}
            className="h-[150px] animate-pulse rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5]"
          />
        ))}
      </div>
    );
  }

  if (list.error) {
    return (
      <div className="px-[22px]">
        <div className="rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] p-6 text-center">
          <p role="alert" className="text-sm text-[#68675F]">
            {list.error}
          </p>
          <button
            type="button"
            onClick={list.retry}
            className="mt-4 rounded-full bg-[#174735] px-5 py-2 text-xs font-semibold !text-white"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const inset = flush ? "mx-[22px]" : "";

  return (
    <div className={flush ? "" : "space-y-3 px-[22px]"}>
      {list.items.length === 0 && !list.hasMore && (
        <div className={`${inset} rounded-[22px] border border-dashed border-[#D8CFBC] bg-[#FFFCF5] p-6 text-center`}>
          <i className="fa-solid fa-hands-praying mb-3 text-[22px] text-[#174735]" />
          <p className="font-serif text-[18px] text-[#174735]">{emptyText}</p>
        </div>
      )}

      {list.items.map(renderItem)}

      {list.moreError && (
        <p role="alert" className={`${flush ? "px-[22px] pt-3" : ""} text-center text-[12px] text-[#9A4A3A]`}>
          {list.moreError}
        </p>
      )}

      {list.hasMore && (
        <button
          type="button"
          onClick={list.loadMore}
          disabled={list.loadingMore}
          className={`${flush ? "mx-[22px] mt-3 w-[calc(100%-44px)]" : "w-full"} rounded-full border border-[#D8CFBC] bg-[#FFFCF5] py-3 text-[12px] font-semibold !text-[#174735] disabled:opacity-60`}
        >
          {list.loadingMore ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
