import Hero from "@/components/sections/Hero";
import RitualJourney from "@/components/sections/RitualJourney";
import Passes from "@/components/sections/Passes";
import Closing from "@/components/sections/Closing";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <RitualJourney />
      <Passes />
      <Closing />
      <Footer />
    </>
  );
}
