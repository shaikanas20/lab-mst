import HeroSection from "../components/HeroSection";
import EventHighlights from "../components/EventHighlights";
import EventSchedule from "../components/EventSchedule";
import Speakers from "../components/Speakers";

function Home() {
  return (
    <>
      <HeroSection />
      <EventHighlights />
      <EventSchedule />
      <Speakers />
    </>
  );
}

export default Home;
