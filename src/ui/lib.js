import { FEELINGS, SAINTS } from "./data";

// The backend's feeling names, matched to the design's drawings and icons.
const BY_NAME = {
  Sadness: "sad", Anxiety: "anxious", Anger: "angry",
  Gratitude: "grateful", "Spiritual dryness": "far", Temptation: "tempted",
};
export const feelingFor = (name) =>
  FEELINGS.find((f) => f.id === BY_NAME[name] || f.name === name);

// Saint portraits in public/saints/ that have a drawn version in the design.
const SLUGS = {
  dymphna: "st-dymphna", rita: "st-rita-of-cascia", francis: "st-francis-of-assisi",
  joan: "st-joan-of-arc", clare: "st-clare-of-assisi", kolbe: "st-maximilian-kolbe",
};
export const drawnSaint = (slug) => SAINTS.find((s) => SLUGS[s.id] === slug);

export const toast = (text) =>
  window.dispatchEvent(new CustomEvent("hh:toast", { detail: text }));

export const share = async (title, text) => {
  try {
    if (navigator.share) await navigator.share({ title, text, url: window.location.href });
    else {
      await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      toast("Copied. Paste it anywhere.");
    }
  } catch (e) {
    if (e.name !== "AbortError") toast("Couldn’t share. Please try again.");
  }
};

// Small things remembered on this device only.
export const readLocal = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export const writeLocal = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode: carry on without saving.
  }
};

export const TEXT_SIZES = [["Medium", "100%"], ["Large", "112%"], ["Extra large", "125%"]];
export const applyTextSize = () => {
  document.documentElement.style.fontSize = TEXT_SIZES[readLocal("hh-text-size", 0)]?.[1] || "100%";
};
