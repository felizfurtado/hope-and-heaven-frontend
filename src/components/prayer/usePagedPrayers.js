import { useEffect, useState } from "react";

// A list that loads 20 at a time. `fetchPage` must be a stable function.
export default function usePagedPrayers(fetchPage) {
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
  };
}
