export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center">
      {/* Logo + Name */}
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="AuraBasket logo" className="h-10" />
        <h1 className="text-2xl font-bold text-pink-600">AuraBasket</h1>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-medium text-gray-600">
        <li className="hover:text-pink-600 cursor-pointer">Home</li>
        <li className="hover:text-pink-600 cursor-pointer">Gifts</li>
        <li className="hover:text-pink-600 cursor-pointer">About</li>
        <li className="hover:text-pink-600 cursor-pointer">Contact</li>
      </ul>

      {/* Mobile Menu Icon */}
      <div className="md:hidden text-2xl cursor-pointer text-pink-600">
        ☰
      </div>
    </nav>
  );
}
