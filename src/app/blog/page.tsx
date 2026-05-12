import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    title: "The secret tips & tricks to prepare a perfect burger",
    date: "04 Jul, 2026",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    slug: "the-secret-tips-tricks-perfect-burger",
    excerpt:
      "Last month, I had the chance to attend CSS Day in Amsterdam, a two day event split between a UI day focusing on the intersection of design and development...",
  },
  {
    title: "5 great cooking gadgets you can buy to save time",
    date: "04 Apr, 2026",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    slug: "great-cooking-gadgets-save-time",
    excerpt:
      "Discover the top 5 cooking gadgets that will revolutionize your kitchen experience and help you save precious time...",
  },
  {
    title: "Exclusive baking lessons from the pastry king",
    date: "04 Apr, 2026",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    slug: "exclusive-baking-lessons-pastry-king",
    excerpt:
      "Learn the secrets of professional baking from the pastry king himself. Master the art of creating perfect pastries...",
  },
];

export default function Blog() {
  return (
    <>
      <section className="relative h-[50vh] min-h-[300px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Blog
          </h1>
          <p className="text-gray-200">
            <Link href="/" className="hover:text-[#C8A97E] transition">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Blog</span>
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F9F6F0]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
              Our Blog & Articles
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Stay updated with the latest culinary trends, recipes, and tips
              from our expert chefs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group"
              >
                <div className="h-52 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-gray-400 text-sm mb-2">{post.date}</p>
                  <h3 className="text-lg font-semibold text-[#2D2D2D] group-hover:text-[#C8A97E] transition leading-relaxed mb-3">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
