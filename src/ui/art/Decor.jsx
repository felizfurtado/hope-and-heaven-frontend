/* eslint-disable no-unused-vars */
// Artwork, drawn in code. Each drawing is a normal React component: <Name className="..." />
import { useId } from "react";

const useSafeId = () => useId().replace(/\W/g, "") + "-";

export function CandleDecor(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 390 170" aria-hidden="true" {...props}>
    <g opacity=".95">
    <g transform="translate(296 66)">
    <circle cy="-14" r="24" fill="#DDB768" opacity=".16" />
    <path d="M0 -26 c5 6 6 9 6 12 a6 6 0 0 1 -12 0 c0 -3 1 -6 6 -12z" fill="#F0C15A" />
    <path d="M0 -18 c2 3 3 4 3 6 a3 3 0 0 1 -6 0 c0 -2 1 -3 3 -6z" fill="#FFF6DC" />
    <rect x="-7" y="-6" width="14" height="60" rx="2" fill="#F8F1DF" />
    <rect x="1" y="-6" width="6" height="60" rx="2" fill="#DCCBA6" /></g>
    <g transform="translate(326 48)">
    <circle cy="-14" r="24" fill="#DDB768" opacity=".16" />
    <path d="M0 -26 c5 6 6 9 6 12 a6 6 0 0 1 -12 0 c0 -3 1 -6 6 -12z" fill="#F0C15A" />
    <path d="M0 -18 c2 3 3 4 3 6 a3 3 0 0 1 -6 0 c0 -2 1 -3 3 -6z" fill="#FFF6DC" />
    <rect x="-7" y="-6" width="14" height="80" rx="2" fill="#F8F1DF" />
    <rect x="1" y="-6" width="6" height="80" rx="2" fill="#DCCBA6" /></g>
    <g transform="translate(356 76)">
    <circle cy="-14" r="24" fill="#DDB768" opacity=".16" />
    <path d="M0 -26 c5 6 6 9 6 12 a6 6 0 0 1 -12 0 c0 -3 1 -6 6 -12z" fill="#F0C15A" />
    <path d="M0 -18 c2 3 3 4 3 6 a3 3 0 0 1 -6 0 c0 -2 1 -3 3 -6z" fill="#FFF6DC" />
    <rect x="-7" y="-6" width="14" height="50" rx="2" fill="#F8F1DF" />
    <rect x="1" y="-6" width="6" height="50" rx="2" fill="#DCCBA6" /></g></g></svg>
  );
}

export function WindowDecor(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 390 170" aria-hidden="true" {...props}>
    <g transform="translate(330 14)">
    <path d="M-34 92 V32 A34 34 0 0 1 34 32 V92Z" fill="#DDB768" />
    <path d="M-28 87 V32 A28 28 0 0 1 28 32 V87Z" fill="#2F6553" />
    <path d="M-28 58 H28 V87 H-28Z" fill="#C98A2E" />
    <path d="M-28 32 A28 28 0 0 1 0 4 V32Z" fill="#F0C15A" />
    <path d="M0 32 H28 V58 H0Z" fill="#5FA184" />
    <path d="M0 4 V87 M-28 32 H28 M-28 58 H28" stroke="#DDB768" strokeWidth="4" />
    <circle cy="45" r="10" fill="#FBEBBF" stroke="#DDB768" strokeWidth="3" /></g></svg>
  );
}

export function RoadDecor(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 390 170" aria-hidden="true" {...props}>
    <circle cx="334" cy="34" r="46" fill="#DDB768" opacity=".15" />
    <circle cx="334" cy="34" r="15" fill="#F0C15A" />
    <path d="M250 100 C290 60 330 70 400 48 V170 H250Z" fill="#2B5F4B" />
    <path d="M286 170 C330 130 300 104 334 84 C346 76 342 68 338 64 L344 63 C356 74 356 84 346 94 C330 110 362 130 340 170Z" fill="#F6E8C6" /></svg>
  );
}

export function GoogleLogo(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" {...props}>
    <path d="M19 10.2c0-.7-.1-1.3-.2-1.9H10v3.7h5c-.2 1.2-.9 2.2-1.9 2.9v2.4h3.1c1.8-1.7 2.8-4.1 2.8-7.1z" fill="#4285F4" />
    <path d="M10 19.3c2.5 0 4.7-.8 6.2-2.3l-3.1-2.4c-.8.6-1.9.9-3.1.9-2.4 0-4.5-1.6-5.2-3.8H1.6v2.5c1.5 3 4.7 5.1 8.4 5.1z" fill="#34A853" />
    <path d="M4.8 11.7a5.6 5.6 0 0 1 0-3.5V5.7H1.6a9.3 9.3 0 0 0 0 8.5z" fill="#FBBC05" />
    <path d="M10 4.3c1.4 0 2.6.5 3.6 1.4L16.3 3A9.3 9.3 0 0 0 1.6 5.7l3.2 2.5C5.5 5.9 7.6 4.3 10 4.3z" fill="#EA4335" /></svg>
  );
}
