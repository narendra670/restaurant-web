import Link from "next/link";

export default function Contact() {
  return (
    <>
      <section className="relative h-[50vh] min-h-[300px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-200">
            <Link href="/" className="hover:text-[#C8A97E] transition">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Contact</span>
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We would love to hear from you. Drop us a message and we&apos;ll
              get back to you as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-6">
              <div className="bg-[#F9F6F0] p-6 rounded-2xl">
                <h3 className="font-semibold text-[#2D2D2D] mb-2">Call Us</h3>
                <a
                  href="tel:(123) 456-7890"
                  className="text-gray-500 hover:text-[#C8A97E] transition"
                >
                  (123) 456-7890
                </a>
              </div>
              <div className="bg-[#F9F6F0] p-6 rounded-2xl">
                <h3 className="font-semibold text-[#2D2D2D] mb-2">Email Us</h3>
                <a
                  href="mailto:info@cuisine-astro.com"
                  className="text-gray-500 hover:text-[#C8A97E] transition"
                >
                  info@cuisine-astro.com
                </a>
              </div>
              <div className="bg-[#F9F6F0] p-6 rounded-2xl">
                <h3 className="font-semibold text-[#2D2D2D] mb-2">
                  Visit Us
                </h3>
                <p className="text-gray-500">
                  837 W. Lcknow Lane
                  <br />
                  Marshalltown, IA 50158
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 bg-[#F9F6F0] p-8 rounded-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A97E] focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A97E] focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A97E] focus:border-transparent"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A97E] focus:border-transparent resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#C8A97E] hover:bg-[#B8956A] text-white px-8 py-3 rounded-full font-medium transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
