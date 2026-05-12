import Image from "next/image";
import Link from "next/link";

const posts = [
  {
    title: "The secret tips & tricks to prepare a perfect burger",
    date: "04 Jul, 2026",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    slug: "the-secret-tips-tricks-perfect-burger",
  },
  {
    title: "5 great cooking gadgets you can buy to save time",
    date: "04 Apr, 2026",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
    slug: "great-cooking-gadgets-save-time",
  },
  {
    title: "Exclusive baking lessons from the pastry king",
    date: "04 Apr, 2026",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80",
    slug: "exclusive-baking-lessons-pastry-king",
  },
];

export default function BlogSection() {
  return (
    <section className="py-20 bg-[#F9F6F0]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D]">
            Our Blog & Articles
          </h2>
          <Link
            href="/blog"
            className="hidden md:inline-flex items-center gap-2 text-[#C8A97E] hover:text-[#B8956A] font-medium transition"
          >
            Read All Articles &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group"
            >
              <div className="h-52 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-gray-400 text-sm mb-2">{post.date}</p>
                <h3 className="text-lg font-semibold text-[#2D2D2D] group-hover:text-[#C8A97E] transition leading-relaxed">
                  {post.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#C8A97E] hover:text-[#B8956A] font-medium transition"
          >
            Read All Articles &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
