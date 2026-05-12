import Image from "next/image";

const services = [
  {
    title: "Caterings",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80",
  },
  {
    title: "Birthdays",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image:
      "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=600&q=80",
  },
  {
    title: "Weddings",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
  },
  {
    title: "Events",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&q=80",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-[#F9F6F0]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#2D2D2D]">
          We also offer unique
          <br />
          services for your events
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {services.map((service) => (
            <div key={service.title} className="text-center group">
              <div className="rounded-2xl overflow-hidden mb-4 h-64">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
