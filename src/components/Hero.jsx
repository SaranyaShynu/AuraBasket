import GiftImage from "../components/GiftImage"

export default function Hero() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-r from-pink-100 via-white to-pink-50 flex items-center px-6 md:px-20 pt-20">
      <div className="w-full flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Text Content */}
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-pink-600 leading-tight">
            Find the Perfect Gift <br />
            for Every Occasion 🎁
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            From birthdays to celebrations — AuraBasket helps you choose thoughtful, personalized gifts that create unforgettable memories.
          </p>

          <button className="mt-6 px-8 py-3 bg-pink-600 text-white font-semibold rounded-full shadow hover:bg-pink-700 transition">
            Shop Now
          </button>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0">
         <GiftImage />
        </div>
      </div>
    </section>
  );
}
