import { useEffect, useState } from "react";

const categories = [
  { title: "Birthday Gifts", query: "birthday gift" },
  { title: "Anniversary Gifts", query: "anniversary gift" },
  { title: "Personalized Gifts", query: "custom gift" },
  { title: "For Kids", query: "kids gift" },
  { title: "For Couples", query: "couple gift" },
  { title: "Home Decor Gifts", query: "home decor gift" },
];

export default function Categories() {
  const accessKey = import.meta.env.VITE_ACCESS_KEY;
  const [images, setImages] = useState({});

  useEffect(() => {
    categories.forEach(async (cat) => {
      const res = await fetch(
        `https://api.unsplash.com/photos/random?query=${cat.query}&client_id=${accessKey}`
      );
      const data = await res.json();

      setImages((prev) => ({
        ...prev,
        [cat.title]: data.urls?.small,
      }));
    });
  }, []);

  return (
    <section className="px-6 md:px-20 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10">
        Shop by Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="bg-white shadow hover:shadow-lg transition rounded-xl p-4 text-center cursor-pointer border border-pink-100 hover:border-pink-300"
          >
            <img
              src={
                images[cat.title] ||
                "https://via.placeholder.com/80?text=Loading"
              }
              alt={cat.title}
              className="w-20 h-20 mx-auto rounded-lg object-cover"
            />
            <h3 className="mt-4 font-semibold text-gray-700">
              {cat.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
