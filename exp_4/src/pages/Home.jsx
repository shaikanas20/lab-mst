import HeroSection from "../components/HeroSection";
import CountdownTimer from "../components/CountdownTimer";
import EventHighlights from "../components/EventHighlights";
import EventSchedule from "../components/EventSchedule";
import Speakers from "../components/Speakers";
import FAQ from "../components/FAQ";
import Sponsors from "../components/Sponsors";

function Home() {
  return (
    <>
      <HeroSection />
      <CountdownTimer />
      <EventHighlights />
      <EventSchedule />
      <Speakers />
      <FAQ />
      <Sponsors />
    </>
  );
}

export default Home;
