import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center">
      {/* Logo + Name */}
      <NavLink to="/" className="flex items-center gap-2">
        <img src="/logo.png" alt="AuraBasket logo" className="h-10" />
        <h1 className="text-2xl font-bold text-pink-600">
          AuraBasket
        </h1>
      </NavLink>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-medium text-gray-600">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-pink-600"
                : "hover:text-pink-600"
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/Gifts"
            className={({ isActive }) =>
              isActive
                ? "text-pink-600"
                : "hover:text-pink-600"
            }
          >
            Gifts
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className="hover:text-pink-600"
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className="hover:text-pink-600"
          >
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Icons Section */}
      <div className="flex items-center gap-6 text-xl text-gray-600">
        {/* Wishlist */}
        <NavLink to="/wishlist" className="hover:text-pink-600 relative">
          ❤️
          <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            0
          </span>
        </NavLink>

        {/* Cart */}
        <NavLink to="/Cart" className="hover:text-pink-600 relative">
          🛒
          <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            0
          </span>
        </NavLink>

        {/* Profile */}
        <NavLink to="/profile" className="hover:text-pink-600">
          👤
        </NavLink>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-2xl cursor-pointer text-pink-600">
          ☰
        </div>
      </div>
    </nav>
  );
}
