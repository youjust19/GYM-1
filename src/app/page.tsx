import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FutureOfFitness from "@/components/sections/FutureOfFitness";
import AxxoraExperience from "@/components/sections/AxxoraExperience";
import LongevityScience from "@/components/sections/LongevityScience";
import Membership from "@/components/sections/Membership";
import Results from "@/components/sections/Results";
import ClubTour from "@/components/sections/ClubTour";
import Franchise from "@/components/sections/Franchise";
import InvestorStory from "@/components/sections/InvestorStory";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1 bg-matte-black">
        <Hero />
        <FutureOfFitness />
        <AxxoraExperience />
        <LongevityScience />
        <Membership />
        <Results />
        <ClubTour />
        <Franchise />
        <InvestorStory />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
