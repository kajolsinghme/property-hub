import Link from "next/link";

const FeaturedProperties = () => {
  return (
    <>
      <section className="max-auto max-w-7xl px-6 py-16 border">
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

      <div>
        {/* Property details */}
      </div>
    </>
  );
};

export default FeaturedProperties;