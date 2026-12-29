import Link from "next/link";
import PropertyCard from "./PropertyCard";

export const mockProperties = [
  {
    id: "1",
    title: "Modern Luxury Apartment",
    location: "Sector 62, Noida",
    price: 8500000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1450,
    propertyType: "Apartment",
    listingType: "Buy",
    image: "/property1.jpg",
  },
  {
    id: "2",
    title: "Beautiful Family Villa",
    location: "Whitefield, Bangalore",
    price: 15000000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2400,
    propertyType: "Villa",
    listingType: "Buy",
    image: "/property2.jpeg",
  },
  {
    id: "3",
    title: "Cozy Modern Apartment",
    location: "Powai, Mumbai",
    price: 45000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    propertyType: "Apartment",
    listingType: "Rent",
    image: "/property_3.jpg",
  },
  {
    id: "4",
    title: "Spacious Independent House",
    location: "Gomti Nagar, Lucknow",
    price: 12000000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2100,
    propertyType: "House",
    listingType: "Buy",
    image: "/property4.jpg",
  },
];

type Filters = {
  listingType: string;
  priceRange: string;
  bedrooms: string;
  propertyType: string;
};

const FeaturedProperties = ({ filter }: { filter: Filters }) => {


  const filteredProperties = mockProperties.filter((property) => {
    return (
      (!filter.listingType || property.listingType === filter.listingType) &&
      (!filter.propertyType || property.propertyType === filter.propertyType) &&
      (!filter.bedrooms ||
        (Number(filter.bedrooms) <= 3
          ? Number(property.bedrooms) === Number(filter.bedrooms)
          : Number(property.bedrooms) >= Number(filter.bedrooms))) &&
      (!filter.priceRange ||
        (filter.priceRange.includes("-")
          ? property.price >= Number(filter.priceRange.split("-")[0]) &&
            property.price <= Number(filter.priceRange.split("-")[1])
          : property.price > Number(filter.priceRange.slice(0, -1))))
    );
  });

  return (
    <>
      <section className="max-w-7xl px-6 pt-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Properties
            </h2>
            <p className="mt-2 text-gray-500">
              Explore our handpicked properties for you.
            </p>
          </div>

          <Link href="/properties">View All Properties →</Link>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 px-6">
        {filteredProperties &&
          filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
      </div>
    </>
  );
};

export default FeaturedProperties;
