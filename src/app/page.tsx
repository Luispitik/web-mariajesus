import HeroSection from "@/components/home/HeroSection";
import AboutPreview from "@/components/home/AboutPreview";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import SellCTA from "@/components/home/SellCTA";
import ServicesGrid from "@/components/home/ServicesGrid";
import Testimonials from "@/components/home/Testimonials";
import OfficesMap from "@/components/home/OfficesMap";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <FeaturedProperties />
      <SellCTA />
      <ServicesGrid />
      <Testimonials />
      <OfficesMap />
    </>
  );
}
