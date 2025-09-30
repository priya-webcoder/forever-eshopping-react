import { useContext, useState, useEffect, useRef } from "react";
import {
  FaSearch,
  FaUserCircle,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const { setShowSearch, getCartCount } = useContext(ShopContext);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    // Prevent scroll when mobile menu is open
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [location, menuOpen]);

  // Active link styling
  const isActive = (path) => location.pathname === path;

  // Logout logic placeholder
  const handleLogout = () => {
    // TODO: Add logout logic here
    setDropdownOpen(false);
    // Optionally redirect to home
  };

  return (
    <nav className="w-full bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center focus:outline-blue-400">
              <img
                src={assets.logo}
                alt="MyShop Logo"
                className="h-10 w-auto md:h-12 transition-transform hover:scale-105"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative group text-gray-700 font-medium transition-colors duration-200 px-2 py-1 ${
                  isActive(link.to) ? "text-blue-600" : "hover:text-blue-600"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-200 ${
                    isActive(link.to) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button
              onClick={() => setShowSearch(true)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-200 focus:outline-blue-400"
              aria-label="Search"
            >
              <FaSearch className="w-5 h-5" />
            </button>

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((open) => !open)}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-200 focus:outline-blue-400"
                aria-label="User menu"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
              >
                <FaUserCircle className="w-6 h-6" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-2xl border border-gray-100 py-2 z-50 animate-fade-in">
                  <Link
                    to="/login"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/orders"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Orders
                  </Link>
                  <hr className="my-1" />
                  <button
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Cart */}
            <div className="relative flex items-center">
              <Link
                to="/cart"
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-200 relative focus:outline-blue-400"
                aria-label="Shopping cart"
                style={{ position: "relative" }}
              >
                <FaShoppingCart className="w-7 h-7" />
                {getCartCount() > 0 && (
                  <span
                    className="absolute flex items-center justify-center top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 font-bold shadow-md"
                    style={{
                      transform: "translate(50%, -50%)",
                      fontSize: "0.85rem",
                      zIndex: 1,
                    }}
                  >
                    {getCartCount()}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-200 focus:outline-blue-400"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <FaBars className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-fade-in fixed inset-x-0 top-16 z-40">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block text-gray-700 font-medium py-2 transition-colors duration-200 ${
                  isActive(link.to) ? "text-blue-600" : "hover:text-blue-600"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Search */}
            <div className="pt-4 border-t border-gray-100">
              <button
                onClick={() => {
                  setShowSearch(true);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg px-4 py-3 font-medium hover:bg-blue-100 transition-colors duration-200"
              >
                <FaSearch className="w-4 h-4 mr-2" />
                Search Products
              </button>
            </div>

            {/* Mobile User Actions */}
            <div className="pt-4 border-t border-gray-100 space-y-2">
              <Link
                to="/login"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/cart"
                className="flex items-center justify-between text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                <span>Cart</span>
                {getCartCount() > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 ml-2">
                    {getCartCount()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px);}
          to { opacity: 1; transform: translateY(0);}
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
