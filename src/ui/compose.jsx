import { useEffect, useRef } from "react";
import { CATEGORIES } from "../services/community";
import "./compose.css";

/* A text box that grows with what is typed, with a character count. */
export function NoteBox({ value, max, onChange, ...rest }) {
  const box = useRef(null);

  useEffect(() => {
    box.current.style.height = "auto";
    box.current.style.height = `${box.current.scrollHeight}px`;
  }, [value]);

  return (
    <div className="rp-note">
      <textarea ref={box} value={value} maxLength={max} onChange={(e) => onChange(e.target.value)} {...rest} />
      <span className={value.length > max - 50 ? "rp-count rp-count-low" : "rp-count"}>
        {value.length.toLocaleString()} / {max.toLocaleString()}
      </span>
    </div>
  );
}

export function Topics({ legend, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="rp-topics">
        {CATEGORIES.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={value === key} onClick={() => onChange(key)}>{label}</button>
        ))}
      </div>
    </fieldset>
  );
}

export function AnonymousSwitch({ on, onChange }) {
  return (
    <button type="button" className="rp-hide" role="switch" aria-checked={on} onClick={() => onChange(!on)}>
      <span>
        <strong>Post anonymously</strong>
        {on ? "Others will see “Someone”. Admins can still tell who posted." : "Others will see your name."}
      </span>
      <span className="switch" />
    </button>
  );
}
