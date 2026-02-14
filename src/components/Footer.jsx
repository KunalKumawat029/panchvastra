import { Instagram, Facebook, Twitter, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-white mt-24">

      <div className="max-w-[1400px] mx-auto px-6 py-16">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold tracking-wide mb-4">
              PANCHVASTRA
            </h2>
            <p className="text-gray-400 text-sm leading-6">
              Premium streetwear inspired by Gen-Z culture.
              Built for comfort, confidence & individuality.
            </p>

            <div className="flex gap-4 mt-6">
              <Instagram className="cursor-pointer hover:text-gray-400 transition" />
              <Facebook className="cursor-pointer hover:text-gray-400 transition" />
              <Twitter className="cursor-pointer hover:text-gray-400 transition" />
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Shop</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/">Regular</Link></li>
              <li><Link to="/">Oversized</Link></li>
              <li><Link to="/">Polo</Link></li>
              <li><Link to="/">New Arrivals</Link></li>
              <li><Link to="/">Best Sellers</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>

            <div className="flex items-center border border-gray-600 rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-black text-sm outline-none"
              />
              <button className="bg-white text-black px-4 py-2 text-sm font-medium hover:bg-gray-200 transition">
                Subscribe
              </button>
            </div>

            <div className="mt-6 space-y-3 text-gray-400 text-sm">
              <p className="flex items-center gap-2">
                <Mail size={16} /> panchvastra9@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <Phone size={16} /> +91 93433 56697
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Strip */}
      <div className="border-t border-gray-800 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} PANCHVASTRA. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
