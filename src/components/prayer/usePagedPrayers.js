import { useEffect, useState } from "react";

// A list that loads 20 at a time. `fetchPage` must be a stable function.
// With `pollMs`, the first page is re-checked in the background: counts and
// removals update quietly, and brand-new items wait behind `showNew()` so
// the page never jumps while someone is reading.
export default function usePagedPrayers(fetchPage, pollMs = 0) {
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadingMore, setLoadingMore] = useState(false);
  const [moreError, setMoreError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    fetchPage(null)
      .then((page) => {
        if (cancelled) return;
        setItems(page.results);
        setCursor(page.cursor);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchPage, reloadKey]);

  const [fresh, setFresh] = useState([]);

  useEffect(() => {
    if (!pollMs || loading || error) return undefined;
    let cancelled = false;

    const check = async () => {
      if (document.hidden) return;
      try {
        const page = await fetchPage(null);
        if (cancelled) return;
        const latest = new Map(page.results.map((r) => [r.id, r]));
        // A page may be re-ordered for display, so look for the earliest date.
        const oldest = page.results.map((r) => r.created_at).sort()[0];

        setItems((current) => {
          const known = new Set(current.map((i) => i.id));
          setFresh(page.results.filter((r) => !known.has(r.id)));

          return current
            .filter(
              // Gone from the server (deleted or hidden) within this page's range.
              (i) => latest.has(i.id) || !oldest || i.created_at < oldest
            )
            .map((i) => {
              const r = latest.get(i.id);
              return r
                ? { ...i, prayer_count: r.prayer_count, update_text: r.update_text }
                : i;
            });
        });
      } catch {
        // Background check: stay quiet and try again next time.
      }
    };

    const timer = setInterval(check, pollMs);
    document.addEventListener("visibilitychange", check);
    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [fetchPage, pollMs, loading, error]);

  const showNew = () => {
    setItems((current) => {
      const seen = new Set(current.map((i) => i.id));
      return [...fresh.filter((i) => !seen.has(i.id)), ...current];
    });
    setFresh([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const retry = () => {
    setLoading(true);
    setError("");
    setReloadKey((key) => key + 1);
  };

  const loadMore = async () => {
    setLoadingMore(true);
    setMoreError("");

    try {
      const page = await fetchPage(cursor);
      setItems((current) => {
        const seen = new Set(current.map((item) => item.id));
        return [...current, ...page.results.filter((i) => !seen.has(i.id))];
      });
      setCursor(page.cursor);
    } catch (err) {
      setMoreError(err.message);
    } finally {
      setLoadingMore(false);
    }
  };

  const updateItem = (id, changes) =>
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...changes } : item
      )
    );

  const removeItem = (id) =>
    setItems((current) => current.filter((item) => item.id !== id));

  return {
    items,
    hasMore: Boolean(cursor),
    loading,
    error,
    retry,
    loadMore,
    loadingMore,
    moreError,
    updateItem,
    removeItem,
    newCount: fresh.length,
    showNew,
  };
}
