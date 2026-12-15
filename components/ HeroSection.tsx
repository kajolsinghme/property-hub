import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/hero_banner.jpg"
        width={1651}
        height={860}
        alt="Hero Section Banner Image"
        className="w-full h-125 object-cover"
        preload={true}
      />

      <div className="absolute inset-0 bg-black/30">
        <div className="absolute top-24 left-14 max-w-2xl text-white">
          <h1 className="text-6xl font-bold leading-tight tracking-tight">
            Find Your
            <br />
            Dream Home
          </h1>

          <p className="mt-5 text-lg text-white/90">
            Discover the best properties to buy or rent in your favourite
            locations.
          </p>

          <div className="mt-8 flex items-center gap-2 rounded-xl bg-white p-2 shadow-xl">
            <input
              type="text"
              placeholder="Enter city, location or property..."
              className="min-w-0 flex-1 px-4 py-3 text-gray-800 outline-none"
            />

            <select className="rounded-lg bg-gray-100 px-4 py-3 text-gray-800 outline-none">
              <option>Buy</option>
              <option>Rent</option>
            </select>

            <button className="rounded-lg bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
