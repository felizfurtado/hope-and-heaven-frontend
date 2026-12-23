import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

export default function useApiList(path, message) {
  const [state, setState] = useState({ items: [], loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    apiFetch(path)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((items) => !cancelled && setState({ items, loading: false, error: "" }))
      .catch(() => !cancelled && setState({ items: [], loading: false, error: message }));
    return () => {
      cancelled = true;
    };
  }, [path, message, attempt]);

  const retry = () => {
    setState({ items: [], loading: true, error: "" });
    setAttempt((n) => n + 1);
  };
  return { ...state, retry };
}
