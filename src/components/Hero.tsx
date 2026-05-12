import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-150 flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Best food for
          <br />
          your taste
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10">
          Discover delectable cuisine and unforgettable moments in our
          welcoming, culinary haven.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/book"
            className="bg-[#C8A97E] hover:bg-[#B8956A] text-white px-8 py-3 rounded-full font-medium transition"
          >
            Book A Table
          </Link>
          <Link
            href="/menu"
            className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-full font-medium transition"
          >
            Explore Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
