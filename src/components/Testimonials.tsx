import Image from "next/image";

const testimonials = [
  {
    text: "Last night, we dined at place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles.",
    author: "Sophire Robson",
    location: "Los Angeles, CA",
    tagline: "The best restaurant",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    text: "Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented.",
    author: "Jack Doe",
    location: "Los Angeles, CA",
    tagline: "Simply delicious",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    text: "The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short of extraordinary. Highly recommended.",
    author: "Marvin Doe",
    location: "Los Angeles, CA",
    tagline: "One of a kind restaurant",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#1C1814]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <p className="text-[#C8A97E] text-sm font-medium mb-3 uppercase tracking-wider">
                {t.tagline}
              </p>
              <p className="text-gray-300 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Image
                  src={t.image}
                  alt={t.author}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-medium text-sm">{t.author}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
