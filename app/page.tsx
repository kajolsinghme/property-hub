import HeroSection from "@/components/ HeroSection";
import Navbar from "@/components/Navbar";
import PropertyFilters from "@/components/PropertyFilters";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PropertyFilters/>
    </>
  );
}