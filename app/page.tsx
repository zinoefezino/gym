import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ClassPreviews from "@/components/ClassPreviews";
import WeeklyTimetable from "@/components/WeeklyTimetable";
import FreeSession from "@/components/FreeSession";
import TrainersTeaser from "@/components/Trainerteaser";
import PricingTeaser from "@/components/PricingTeaser";
import FinalCta from "@/components/FinalCta";
import Reviews from "@/components/Reviews";
import VisitInfo from "@/components/VisitInfo";
import FirstWeek from "@/components/FirstWeek";
import GymFaq from "@/components/GymFaq";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <TrustStrip />
      <ClassPreviews />
      <WeeklyTimetable />
      <TrainersTeaser />
      <PricingTeaser />
      <FreeSession />
      <Reviews />
      <FirstWeek />
      <VisitInfo />
      <GymFaq />
      <FinalCta />
    </main>
  );
}
