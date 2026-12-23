import { Head } from "../../ui/ui";

export default function InnerPageHeader({ onBack, backLabel = "Go back" }) {
  return <Head title="Hope & Heaven" onBack={onBack} backLabel={backLabel} />;
}
