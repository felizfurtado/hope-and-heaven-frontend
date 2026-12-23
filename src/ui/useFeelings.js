import { useEffect, useState } from "react";
import { apiUrl } from "../services/api";

export default function useFeelings() {
  const [state, setState] = useState({ feelings: [], loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetch(apiUrl("feelings/"))
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((feelings) => !cancelled && setState({ feelings, loading: false, error: "" }))
      .catch(() => !cancelled && setState({ feelings: [], loading: false, error: "Couldn’t load feelings." }));
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = () => {
    setState({ feelings: [], loading: true, error: "" });
    setAttempt((n) => n + 1);
  };
  return { ...state, retry };
}
