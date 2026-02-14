import { Link } from "react-router-dom";

function About() {
  return (
    <div className="bg-white">

      {/* HERO SECTION */}
      <div className="relative h-[60vh] w-full">
        <img
          src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1600&h=900&fit=crop"
          alt="about hero"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-wide">
            More Than Just Clothing
          </h1>
        </div>
      </div>

      {/* BRAND STORY */}
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1000&fit=crop"
            alt="brand story"
            className="rounded-xl"
          />

          <div>
            <h2 className="text-3xl font-bold mb-6">
              Our Story
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              Panchvastra was built for a generation that refuses to blend in.
              We create premium streetwear designed for comfort,
              confidence and individuality.
            </p>

            <p className="text-gray-600 leading-7">
              Inspired by Gen-Z culture, music, street energy and minimal
              aesthetics — every drop represents expression, not just fashion.
            </p>
          </div>

        </div>
      </div>

      {/* MISSION SECTION */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-[1200px] mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-6">
            Our Mission
          </h2>

          <p className="text-gray-600 max-w-[700px] mx-auto leading-7">
            To redefine everyday essentials by combining premium quality
            fabrics, modern silhouettes, and affordable pricing —
            without compromising identity.
          </p>

        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="max-w-[1200px] mx-auto px-6 py-20">

        <h2 className="text-3xl font-bold text-center mb-16">
          Why Choose Panchvastra?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div className="p-6 rounded-xl border hover:shadow-lg transition">
            <h3 className="font-semibold mb-3 text-lg">
              Premium Fabric
            </h3>
            <p className="text-gray-600 text-sm">
              240 GSM cotton for maximum comfort & durability.
            </p>
          </div>

          <div className="p-6 rounded-xl border hover:shadow-lg transition">
            <h3 className="font-semibold mb-3 text-lg">
              Street Inspired
            </h3>
            <p className="text-gray-600 text-sm">
              Designs influenced by global urban culture.
            </p>
          </div>

          <div className="p-6 rounded-xl border hover:shadow-lg transition">
            <h3 className="font-semibold mb-3 text-lg">
              Affordable Luxury
            </h3>
            <p className="text-gray-600 text-sm">
              Premium feel without premium pricing.
            </p>
          </div>

        </div>

      </div>

      {/* LIFESTYLE IMAGE SECTION */}
      <div className="relative h-[50vh]">
        <img
          src="https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1600&h=900&fit=crop"
          alt="lifestyle"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-center px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Wear Your Vibe
          </h2>

          <Link
            to="/products"
            className="mt-4 px-8 py-3 bg-white text-black font-medium rounded-md hover:bg-gray-200 transition"
          >
            Shop Now
          </Link>
        </div>
      </div>

    </div>
  );
}

export default About;
