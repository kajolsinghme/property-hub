import Image from "next/image";
import Link from "next/link";

type Property = {
  id: string;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType: string;
  listingType: string;
  image: string;
};

const PropertyCard = ({ property }: { property: Property }) => {
  return (
    <Link href={`/properties/${property.id}`}><div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
           sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 hover:scale-105"
        />
      </div>

      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900">
          {property.title}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {property.location}
        </p>

        <p className="mt-3 text-xl font-bold text-purple-700">
          ₹{property.price.toLocaleString("en-IN")}
        </p>

        <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-3 text-sm text-gray-600">
          <span>{property.bedrooms} Beds</span>
          <span>{property.bathrooms} Baths</span>
          <span>{property.area.toLocaleString("en-IN")} sq.ft.</span>
        </div>
      </div>
    </div></Link>
  );
};

export default PropertyCard;

