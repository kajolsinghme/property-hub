"use client";

import HeroSection from "@/components/HeroSection";
import FeaturedProperties from "@/components/FeaturedProperties";
import Navbar from "@/components/Navbar";
import PropertyFilters from "@/components/PropertyFilters";
import Footer from "@/components/Footer";
import { useState } from "react";

type Filters = {
  listingType: string;
  priceRange: string;
  bedrooms: string;
  propertyType: string;
};

export default function Home() {
  const [filter, setFilter] = useState({
    listingType: "",
    priceRange: "",
    bedrooms: "",
    propertyType: "",
  });

  const updateFilterValues = (filterKey: keyof Filters, filterValue: string) => {
    setFilter((prev) => ({...prev, [filterKey]: filterValue}))
  }
  return (
    <>
      <Navbar />
      <HeroSection />
      <PropertyFilters updateFilterValues={updateFilterValues} />
      <FeaturedProperties filter={filter} />
      <Footer />
    </>
  );
}
