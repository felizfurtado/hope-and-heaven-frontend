import JourneyBanner from "../components/common/JourneyBanner";
import { Band, Card } from "../ui/ui";

// Journeys are not ready yet. The journey pages are kept in the project for later.
export default function JourneysPage() {
  return (
    <>
      <Band title="Journeys" text="A few quiet minutes, one day at a time." />
      <div className="body" style={{ gap: 16 }}>
        <JourneyBanner />
        <Card className="stack tight center">
          <h2 className="heading">Coming soon</h2>
          <p className="text muted">We are still preparing this. Please check back later.</p>
        </Card>
      </div>
    </>
  );
}
