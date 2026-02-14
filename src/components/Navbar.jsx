import { useState } from "react";
import { Menu, X, Search, Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6">
        
        <div className="flex items-center justify-between h-16">

          {/* LEFT - Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wide">
            PANCHVASTRA
          </Link>

          {/* CENTER - Search Bar (Desktop) */}
          <div className="hidden md:flex items-center w-[400px] border rounded-full px-4 py-2 bg-gray-50">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search for products..."
              className="ml-3 w-full bg-transparent outline-none text-sm"
            />
          </div>

          {/* RIGHT - Menu + Icons */}
          <div className="flex items-center gap-6">

            {/* Desktop Links */}
            <div className="hidden md:flex gap-6 text-sm font-medium">
              <Link to="/about" className="hover:text-gray-600">About Us</Link>
              <Link to="/" className="hover:text-gray-600">Contact Us</Link>
            </div>

            {/* Cart */}
            <div className="relative">
              <ShoppingCart className="cursor-pointer hover:scale-110 transition" size={20} />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                2
              </span>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-3">
          <div className="flex items-center border rounded-full px-4 py-2 bg-gray-50">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="ml-3 w-full bg-transparent outline-none text-sm"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 py-4 border-t text-sm font-medium">
            <Link to="/" onClick={() => setMenuOpen(false)}>About Us</Link>
            <Link to="/" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
