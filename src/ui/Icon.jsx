const PATHS = {
  send: "M12 19 V5 M6 11 l6 -6 6 6",
  block: "M12 4 a8 8 0 1 0 0.01 0 M6.4 6.4 l11.2 11.2",
  trash: "M5 7 h14 M10 7 V4.5 h4 V7 M7 7 l1 13 h8 l1 -13 M10.5 10.5 v6 M13.5 10.5 v6",
  save: "M6 3.5 h12 v17 l-6 -4.5 -6 4.5z",
  heart: "M12 20 C4 14 3 10 3 8 a4.5 4.5 0 0 1 9 -1.5 a4.5 4.5 0 0 1 9 1.5 c0 2 -1 6 -9 12z",
  share: "M12 15 V4 M8 8 l4 -4 4 4 M5 13 v6 h14 v-6",
  chev: "M9 5 l7 7 -7 7",
  back: "M15 5 l-7 7 7 7",
  home: "M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4Z",
  pray: "M12 2 c3.5 4 4.5 6 4.5 8 a4.5 4.5 0 0 1 -9 0 c0 -2 1 -4 4.5 -8z M8.5 17 h7 v5 h-7z",
  book: "M12 6 C9 4 6 4 3 5 V19 C6 18 9 18 12 20 C15 18 18 18 21 19 V5 C18 4 15 4 12 6Z M12 6 V20",
  path: "M5 21 h5 a3 3 0 0 0 0 -6 h-1 a3 3 0 0 1 0 -6 h7 M16 3 v9 M13 6 h6",
  drop: "M12 3 c5 6 6 9 6 12 a6 6 0 0 1 -12 0 c0 -3 1 -6 6 -12z",
  wind: "M3 9 h10 a3 3 0 1 0 -3 -3 M3 13 h15 a3 3 0 1 1 -3 3 M3 17 h7",
  flame: "M12 3 c1 4 6 6 6 11 a6 6 0 0 1 -12 0 c0 -2 1 -4 3 -5 c0 2 1 3 2 3 c1 -3 0 -6 1 -9z",
  sun: "M12 8 a4 4 0 1 0 0.01 0z M12 2 v2.5 M12 19.5 v2.5 M2 12 h2.5 M19.5 12 h2.5 M5 5 l1.7 1.7 M17.3 17.3 L19 19 M19 5 l-1.7 1.7 M6.7 17.3 L5 19",
  compass: "M12 3 a9 9 0 1 0 0.01 0z M15.5 8.5 l-2 5 -5 2 2 -5z",
  shield: "M12 3 l8 3 v6 c0 5 -4 8 -8 9 c-4 -1 -8 -4 -8 -9 v-6z M12 8 v7 M9 11 h6",
  lock: "M7 11 V8 a5 5 0 0 1 10 0 V11 M5 11 H19 V21 H5Z",
  gear: "M4 8 h9 M17 8 h3 M4 16 h3 M11 16 h9 M15 6 a2 2 0 1 0 .01 0z M9 14 a2 2 0 1 0 .01 0z",
  phone: "M5 4 h4 l2 5 -2.5 2 a12 12 0 0 0 5 5 l2 -2.5 5 2 v4 a2 2 0 0 1 -2 2 C10 21 3 14 3 6 a2 2 0 0 1 2 -2z",
  check: "M5 12 l5 5 L19 7",
  pen: "M4 20 l1 -5 L16 4 l4 4 L9 19z",
  chat: "M4 5 h16 v11 h-9 l-5 4 v-4 H4z",
  star: "M12 3 l2.7 5.8 6.3 .8 -4.6 4.3 1.2 6.2 L12 17 l-5.6 3.1 1.2 -6.2 L3 9.6 l6.3 -.8z",
  user: "M12 12 a4 4 0 1 0 -0.01 0z M4 21 c0 -5 4 -6 8 -6 s8 1 8 6",
  info: "M12 3 a9 9 0 1 0 0.01 0z M12 11 v5 M12 7.5 v.2",
  people: "M9 11 a3.5 3.5 0 1 0 -0.01 0z M2.5 20 c0 -4.5 3 -6 6.5 -6 s6.5 1.5 6.5 6 M16 4.5 a3.5 3.5 0 0 1 0 6.5 M18 14.5 c2.5 .7 3.5 2.5 3.5 5.5",
  bell: "M6 16 v-5 a6 6 0 0 1 12 0 v5 l1.5 2 H4.5z M10 21 h4",
  clock: "M12 3 a9 9 0 1 0 0.01 0z M12 7 v5 l3.5 2",
  text: "M4 19 L9.5 5 L15 19 M6 14 h7 M17 19 v-7 M15 12 h5",
  globe: "M12 3 a9 9 0 1 0 0.01 0z M3 12 h18 M12 3 c3.5 3 3.5 15 0 18 M12 3 c-3.5 3 -3.5 15 0 18",
  mask: "M12 5 c5 0 9 4 10 7 c-1 3 -5 7 -10 7 s-9 -4 -10 -7 c1 -3 5 -7 10 -7z M4 20 L20 4",
  mail: "M3 6 h18 v13 h-18z M3 7 l9 7 9 -7",
  doc: "M6 3 h9 l4 4 v14 h-13z M9 12 h7 M9 16 h7",
  out: "M10 4 H5 v16 h5 M10 12 h10 M16 8 l4 4 -4 4",
  find: "M10.5 4 a6.5 6.5 0 1 0 0.01 0z M15.5 15.5 L20 20",
  flag: "M5 21 V4 h12 l-2.5 4 2.5 4 H5",
  down: "M6 9 l6 6 6 -6",
  more: "M5 12 h.01 M12 12 h.01 M19 12 h.01",
};

export function Icon({ name, size = 24, fill = "none", width = 1.9 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
