type Filters = {
  listingType: string;
  priceRange: string;
  bedrooms: string;
  propertyType: string;
};

const PropertyFilters = ({updateFilterValues,}: {updateFilterValues: (key: keyof Filters, value: string) => void}) => {


  return (
    <section className="relative z-10 mx-auto -mt-8 max-w-6xl rounded-xl bg-white p-6 shadow-lg">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Listing Type
          </label>
          <select onChange={(e) => updateFilterValues("listingType", e.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none focus:border-blue-500">
            <option value="">Buy or Rent</option>
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Price Range
          </label>
          <select onChange={(e) => updateFilterValues("priceRange", e.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none focus:border-blue-500">
            <option  value="">Any Price</option>
            <option value="0-5000000">Under ₹50 Lakh</option>
            <option value="5000000-10000000">₹50 Lakh – ₹1 Crore</option>
            <option value="10000000-20000000">₹1 – ₹2 Crore</option>
            <option value="20000000+">Above ₹2 Crore</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Bedrooms
          </label>
          <select onChange={(e) => updateFilterValues("bedrooms", e.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none focus:border-blue-500">
            <option value="">Any Bedrooms</option>
            <option value="1">1 BHK</option>
            <option value="2">2 BHK</option>
            <option value="3">3 BHK</option>
            <option value="4">4+ BHK</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Property Type
          </label>
          <select onChange={(e) => updateFilterValues("propertyType", e.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none focus:border-blue-500">
            <option value="">All Properties</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Plot">Plot</option>
          </select>
        </div>

      </div>
    </section>
  );
};

export default PropertyFilters;
