// Journey progress, saved saints, "gave me hope" and text size. They are kept
// on this device, and on the account when the person is signed in.
import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";
import { applyTextSize, readLocal, toast, writeLocal } from "./lib";

const KEYS = ["hh-days-done", "hh-saved-saints", "hh-hope", "hh-text-size"];
const changed = () => window.dispatchEvent(new Event("hh:state"));
const signedIn = () => Boolean(localStorage.getItem("access"));

export function useStored(key, fallback) {
  const [value, setValue] = useState(() => readLocal(key, fallback));
  useEffect(() => {
    const read = () => setValue(readLocal(key, fallback));
    window.addEventListener("hh:state", read);
    return () => window.removeEventListener("hh:state", read);
  }, [key, fallback]);
  return value;
}

export const store = (key, value) => {
  writeLocal(key, value);
  changed();
};

export const send = async (path, method = "POST", body) => {
  if (!signedIn()) return;
  try {
    const response = await apiFetch(path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) throw new Error();
  } catch {
    toast("Saved on this device only for now.");
  }
};

// Take the account's copy. Called when someone is signed in.
export const loadAccount = async () => {
  try {
    const response = await apiFetch("me/state/");
    if (!response.ok) return;
    const state = await response.json();
    writeLocal("hh-days-done", state.days_done?.anxiety || []);
    writeLocal("hh-saved-saints", state.saved_saints || []);
    writeLocal("hh-hope", (state.hope_stories || []).map(String));
    writeLocal("hh-text-size", state.text_size || 0);
    applyTextSize();
    changed();
  } catch {
    // Offline: keep what is on this device.
  }
};

// On sign-out, so the next person on this device starts clean.
export const forgetAccount = () => {
  KEYS.forEach((key) => localStorage.removeItem(key));
  applyTextSize();
  changed();
};
