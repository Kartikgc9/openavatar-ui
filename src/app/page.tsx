import { Navbar }              from "@/components/navigation/Navbar";
import { Footer }              from "@/components/navigation/Footer";
import { HeroSection }         from "@/components/sections/HeroSection";
import { AgentShowcase }       from "@/components/sections/AgentShowcase";
import { FeatureGrid }         from "@/components/sections/FeatureGrid";
import { PlatformSection }     from "@/components/sections/PlatformSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { LeaderboardSection }  from "@/components/sections/LeaderboardSection";
import { PricingSection }      from "@/components/sections/PricingSection";
import { CTASection }          from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AgentShowcase />
        <FeatureGrid />
        <PlatformSection />
        <TestimonialsSection />
        <LeaderboardSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
