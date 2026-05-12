import Image from "next/image";
import Link from "next/link";

const menuItems = [
  {
    title: "Breakfast",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80",
  },
  {
    title: "Main Dishes",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    title: "Drinks",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80",
  },
  {
    title: "Desserts",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
  },
];

export default function BrowseMenu() {
  return (
    <section className="py-20 bg-[#F9F6F0]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#2D2D2D]">
          Browse Our Menu
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group"
            >
              <div className="h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-[#2D2D2D]">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
                <Link
                  href="/menu"
                  className="text-[#C8A97E] hover:text-[#B8956A] font-medium text-sm transition"
                >
                  Explore Menu &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
