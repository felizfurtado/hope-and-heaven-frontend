import { useEffect, useRef } from "react";

// For a full-screen feed: stop the page behind from scrolling, focus the back
// button, and call `onEscape` for the Escape key. Returns the button's ref.
export default function useFeedScreen(onEscape) {
  const closeButton = useRef(null);

  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onEscape();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onEscape]);

  return closeButton;
}
