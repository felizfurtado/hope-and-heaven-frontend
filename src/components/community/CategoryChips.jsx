import { CATEGORIES } from "../../services/community";

// A row of categories. With `all`, it scrolls sideways and starts with "All".
export default function CategoryChips({ value, onChange, all = false, label }) {
  const options = all ? [["", "All"], ...CATEGORIES] : CATEGORIES;

  return (
    <div
      role="group"
      aria-label={label}
      className={
        all
          ? "flex gap-2 overflow-x-auto px-[22px] pb-4 [scrollbar-width:none]"
          : "flex flex-wrap gap-2"
      }
    >
      {options.map(([key, name]) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={`shrink-0 rounded-full border px-4 py-2 text-[12px] font-semibold transition active:scale-95 ${
            value === key
              ? "border-[#174735] bg-[#174735] !text-white"
              : "border-[#D8CFBC] bg-[#FFFCF5] !text-[#174735]"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
