import { CATEGORIES } from "../services/community";

export default function CategoryPick({ value, onChange, all = false, label }) {
  const options = all ? [["", "All"], ...CATEGORIES] : CATEGORIES;
  return (
    <div className={"chips" + (all ? " scroll" : "")} role="group" aria-label={label}>
      {options.map(([key, name]) => (
        <button key={key} type="button" className="chip" aria-pressed={value === key} onClick={() => onChange(key)}>{name}</button>
      ))}
    </div>
  );
}
