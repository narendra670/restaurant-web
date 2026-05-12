import Image from "next/image";
import Link from "next/link";

const menuCategories = [
  {
    name: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80",
    items: [
      "Continental Breakfast",
      "Pancakes with Maple Syrup",
      "Eggs Benedict",
      "French Toast",
      "Avocado Toast",
      "Fresh Fruit Bowl",
    ],
  },
  {
    name: "Main Dishes",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    items: [
      "Grilled Salmon",
      "Beef Steak",
      "Chicken Parmesan",
      "Vegetable Pasta",
      "Seafood Platter",
      "Lamb Chops",
    ],
  },
  {
    name: "Drinks",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&q=80",
    items: [
      "Fresh Orange Juice",
      "Smoothies",
      "Coffee & Espresso",
      "Herbal Tea",
      "Cocktails",
      "Soft Drinks",
    ],
  },
  {
    name: "Desserts",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    items: [
      "Chocolate Lava Cake",
      "Tiramisu",
      "Ice Cream Sundae",
      "Cheesecake",
      "Crème Brûlée",
      "Fruit Tart",
    ],
  },
];

export default function Menu() {
  return (
    <>
      <section className="relative h-[50vh] min-h-[300px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Menu
          </h1>
          <p className="text-gray-200">
            <Link href="/" className="hover:text-[#C8A97E] transition">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Menu</span>
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F9F6F0]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
              Browse Our Menu
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Discover a wide variety of delicious options crafted by our expert
              chefs using the freshest ingredients.
            </p>
          </div>

          <div className="space-y-16">
            {menuCategories.map((category) => (
              <div
                key={category.name}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                <div className="rounded-2xl overflow-hidden h-[400px]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={800}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-[#2D2D2D] mb-6">
                    {category.name}
                  </h3>
                  <ul className="space-y-4">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between pb-3 border-b border-gray-200"
                      >
                        <span className="text-gray-700">{item}</span>
                        <span className="text-[#C8A97E] font-medium">
                          $12.99
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
