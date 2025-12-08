import { useEffect, useState } from "react";

const products = [
  {
    id: 1,
    name: "Custom Name Mug",
    price: "₹399",
    query: "custom mug gift",
  },
  {
    id: 2,
    name: "Photo Frame Gift",
    price: "₹699",
    query: "photo frame gift",
  },
  {
    id: 3,
    name: "Gift Box Combo",
    price: "₹999",
    query: "gift box combo",
  },
  {
    id: 4,
    name: "Teddy Bear",
    price: "₹499",
    query: "teddy bear gift",
  },
];

export default function ProductFeature() {
  const accessKey = import.meta.env.VITE_ACCESS_KEY;
  const [images, setImages] = useState({});

  useEffect(() => {
    products.forEach(async (product) => {
      const res = await fetch(
        `https://api.unsplash.com/photos/random?query=${product.query}&client_id=${accessKey}`
      );

      const data = await res.json();

      setImages((prev) => ({
        ...prev,
        [product.id]: data.urls?.small,
      }));
    });
  }, []);

  return (
    <section className="py-16 bg-pink-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-pink-600">
          Featured Products
        </h2>

        <p className="text-center text-gray-600 mt-2">
          Handpicked gifts loved by our customers ❤️
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-10">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4"
            >
              <img
                src={
                  images[item.id] ||
                  "https://via.placeholder.com/300x200?text=Loading"
                }
                alt={item.name}
                className="w-full h-40 object-cover rounded-lg"
              />

              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                {item.name}
              </h3>

              <p className="mt-1 text-pink-600 font-bold">{item.price}</p>

              <button className="mt-4 w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
