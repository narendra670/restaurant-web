import Image from "next/image";

export default function DeliverySection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=500&q=80"
              alt="Food 1"
              width={400}
              height={500}
              className="rounded-2xl w-full h-64 object-cover"
            />
            <Image
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&q=80"
              alt="Food 2"
              width={400}
              height={300}
              className="rounded-2xl w-full h-48 object-cover mt-8"
            />
            <Image
              src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&q=80"
              alt="Food 3"
              width={400}
              height={300}
              className="rounded-2xl w-full h-48 object-cover"
            />
            <Image
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=500&q=80"
              alt="Food 4"
              width={400}
              height={500}
              className="rounded-2xl w-full h-64 object-cover -mt-8"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              Fastest Food Delivery in City
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Our visual designer lets you quickly and of drag a down your way
              to customapps for both keep desktop.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#C8A97E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#C8A97E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#2D2D2D]">Delivery within 30 minutes</p>
                  <p className="text-gray-500 text-sm">Fast and reliable delivery service</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#C8A97E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#C8A97E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#2D2D2D]">Best Offer & Prices</p>
                  <p className="text-gray-500 text-sm">Great deals and competitive pricing</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#C8A97E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#C8A97E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#2D2D2D]">Online Services Available</p>
                  <p className="text-gray-500 text-sm">Order easily from our website</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
