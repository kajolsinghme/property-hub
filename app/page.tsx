import HeroSection from "@/components/ HeroSection";
import FeaturedProperties from "@/components/FeaturedProperties";
import Navbar from "@/components/Navbar";
import PropertyFilters from "@/components/PropertyFilters";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PropertyFilters/>
      <FeaturedProperties/>
    </>
  );
}