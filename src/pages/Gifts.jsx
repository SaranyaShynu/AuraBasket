import GiftImage from "../components/GiftImage";
import { useCart } from "../context/CartContext";

/* 🔹 Main Gift Page */
export default function Gift() {
  const { cart, wishlist, toggleCart, toggleWishlist } = useCart();

  const giftsData = [
    {
      id: 1,
      name: "Custom Name Mug",
      price: 399,
      image: "/products/mug.png",
      discount: 20,
      rating: 4.5,
    },
    {
      id: 2,
      name: "Photo Frame",
      price: 699,
      image: "/products/frame.png",
      rating: 4.2,
    },
    {
      id: 3,
      name: "Gift Box Combo",
      price: 999,
      image: "/products/giftbox.png",
      discount: 10,
      rating: 4.8,
    },
  ];

  /* 🔹 Discount Calculation */
  const finalPrice = (price, discount) =>
    discount ? price - (price * discount) / 100 : price;

  /* 🔹 Star Rating UI */
  const StarRating = ({ rating }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-sm ${
            rating >= star ? "text-yellow-400" : "text-gray-300"
          }`}
        >
          ★
        </span>
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating}</span>
    </div>
  );

  return (
    <div className="px-8 py-10 pt-24">
      {/* 🔹 Banner */}
      <div className="relative h-64 rounded-2xl overflow-hidden mb-12">
        <GiftImage />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-4xl font-bold text-white">
            Find the Perfect Gift 🎁
          </h2>
        </div>
      </div>

      {/* 🔹 Cart & Wishlist Count */}
      <div className="flex justify-end gap-6 mb-6 font-semibold text-sm">
        <span>🛒 Cart: {cart.length}</span>
        <span>❤️ Wishlist: {wishlist.length}</span>
      </div>

      {/* 🔹 Gift Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {giftsData.map((gift) => {
          const inCart = cart.find((item) => item.id === gift.id);
          const inWishlist = wishlist.includes(gift.id);

          return (
            <div
              key={gift.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden relative"
            >
              {/* Discount Badge */}
              {gift.discount && (
                <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded">
                  {gift.discount}% OFF
                </span>
              )}

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(gift.id)}
                className="absolute top-3 right-3 text-xl"
              >
                {inWishlist ? "❤️" : "🤍"}
              </button>

              <img
                src={gift.image}
                alt={gift.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold text-lg">{gift.name}</h3>

                <StarRating rating={gift.rating} />

                <div className="mt-2">
                  {gift.discount ? (
                    <div className="flex gap-2 items-center">
                      <span className="text-pink-500 font-bold">
                        ₹{finalPrice(gift.price, gift.discount)}
                      </span>
                      <span className="line-through text-gray-400 text-sm">
                        ₹{gift.price}
                      </span>
                    </div>
                  ) : (
                    <span className="text-pink-500 font-bold">
                      ₹{gift.price}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => toggleCart(gift)}
                  className={`mt-4 w-full py-2 rounded font-semibold transition ${
                    inCart
                      ? "bg-gray-300 text-gray-700"
                      : "bg-pink-500 text-white hover:bg-pink-600"
                  }`}
                >
                  {inCart ? "Remove from Cart" : "Add to Cart"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
