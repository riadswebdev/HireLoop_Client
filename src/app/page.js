import CTASection from "@/components/CTASection";
import FeaturesSection from "@/components/FeaturesSection";
import HeroSection from "@/components/HeroSection";
import PricingSection from "./PricingSection";
import StatsSection from "@/components/StatsSection";


export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection/>
      <PricingSection/>
    <FeaturesSection/>
      <CTASection/>
    </>
  );
}
