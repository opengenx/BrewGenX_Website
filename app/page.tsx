import SmoothScroll from "@/components/animations/SmoothScroll";
import { StreamBoundary } from "@/components/animations/ScrollTransitions";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CoffeeStorySection from "@/components/sections/CoffeeStorySection";
import SignatureMenuSection from "@/components/sections/SignatureMenuSection";
import BrewingSection from "@/components/sections/BrewingSection";
import CafeExperienceSection from "@/components/sections/CafeExperienceSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

/**
 * One continuous pour: each chapter hands the coffee stream to the next.
 * Hero → (flood) → Story → Menu → Brewing → Cafe → Why → Reviews → Last sip.
 */
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <a href="#story" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-espresso">
        Skip to content
      </a>
      <Navbar />
      <main>
        <HeroSection />
        <CoffeeStorySection />
        <StreamBoundary sway={16} />
        <SignatureMenuSection />
        <StreamBoundary sway={12} flip />
        <BrewingSection />
        <StreamBoundary sway={18} />
        <CafeExperienceSection />
        <StreamBoundary sway={10} flip />
        <WhyChooseUsSection />
        <StreamBoundary sway={14} />
        <TestimonialsSection />
        <StreamBoundary sway={12} flip />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
