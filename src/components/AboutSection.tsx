import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&q=80"
              alt="Restaurant interior"
              width={700}
              height={500}
              className="rounded-2xl w-full h-125 object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#C8A97E] text-white p-6 rounded-2xl hidden md:block">
              <p className="text-sm font-medium">Come and visit us</p>
              <a
                href="tel:(123) 456-7890"
                className="block text-sm mt-1 hover:underline"
              >
                (123) 456-7890
              </a>
              <a
                href="mailto:info@cuisine-astro.com"
                className="block text-sm hover:underline"
              >
                nsanrendra@gmail.com
              </a>
              <p className="text-sm mt-1">
                837 W. Lucknow Lane
                <br />
                Lucknow, IA 50158
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              We provide healthy food for your family.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Our story began with a vision to create a unique dining experience
              that merges fine dining, exceptional service, and a vibrant
              ambiance. Rooted in city&apos;s rich culinary culture, we aim to
              honor our local roots while infusing a global palate.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              At place, we believe that dining is not just about food, but also
              about the overall experience. Our staff, renowned for their warmth
              and dedication, strives to make every visit an unforgettable event.
            </p>
            <Link
              href="/book"
              className="inline-block bg-[#C8A97E] hover:bg-[#B8956A] text-white px-8 py-3 rounded-full font-medium transition"
            >
              Book A Table
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
