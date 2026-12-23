import { Band } from "./ui";

export default function PrayerHeader({ mine = false }) {
  return (
    <Band title="Prayer Circle" text="No one here prays alone."
      tabs={[{ to: "/prayers", label: "Pray for others", on: !mine }, { to: "/prayer-mine", label: "My requests", on: mine }]} />
  );
}
