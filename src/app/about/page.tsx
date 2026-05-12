import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
      <section className="relative h-[50vh] min-h-75 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-gray-200">
            <Link href="/" className="hover:text-[#C8A97E] transition">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>About</span>
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80"
                alt="Restaurant"
                width={700}
                height={500}
                className="rounded-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
                We provide healthy food for your family.
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Our story began with a vision to create a unique dining
                experience that merges fine dining, exceptional service, and a
                vibrant ambiance. Rooted in city&apos;s rich culinary culture,
                we aim to honor our local roots while infusing a global palate.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                At place, we believe that dining is not just about food, but
                also about the overall experience. Our staff, renowned for their
                warmth and dedication, strives to make every visit an
                unforgettable event.
              </p>
              <div className="flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-[#C8A97E]">15+</p>
                  <p className="text-gray-500 text-sm">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#C8A97E]">50+</p>
                  <p className="text-gray-500 text-sm">Menu Categories</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#C8A97E]">1000+</p>
                  <p className="text-gray-500 text-sm">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
