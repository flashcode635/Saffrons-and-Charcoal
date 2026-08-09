import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiShoppingCart, FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar({ cartCount }) {
  const { darkMode, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/cart", label: "Cart" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`w-full  h-[5vh] sm:h-auto z-10 absolute`}>
      <div
        style={{
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        }}
        className={`max-w-7xl m-4 rounded-xl px-4 sm:px-6 lg:px-8 bg-yellow-50/9 backdrop-blur-sm `}
      >
        <div className="flex justify-between   h-14 ">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <span className={`text-2xl font-bold text-white font-bussin `}>
                <span className="md:hidden text-amber-400
                tracking-[5px] ">S&amp;C</span> {/* Shows short logo on mobile menu bar */}
                <span className="hidden md:inline text-amber-400">SAFFRONS &amp; CHARCOAL</span> {/* Shows full logo on desktop navbar */}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
                <Link
                    key={link.to}
                    to={link.to}
                    className={`relative px-2.5 py-1.5 rounded-md text-md font-medium ${
                        isActive(link.to)
                            ? `bg-amber-300/80 text-black text-shadow-black`
                            : `text-yellow-500 transition-all duration-500 hover:bg-amber-100 hover:text-yellow-900`
                    }`}
                >
                  {link.label}
                  {link.to === "/cart" && cartCount > 0 && (
                      <span className="absolute -top-0 -right-2 inline-flex items-center justify-center px-1.5 pt-1 pb-0.5 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                    {cartCount}
                  </span>
                  )}
                </Link>
            ))}

            {/* Theme Toggle */}
            {/*<button*/}
            {/*  onClick={toggleTheme}*/}
            {/*  className={`p-2 rounded-full ${darkMode ? 'text-yellow-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-amber-300'}`}*/}
            {/*  aria-label="Toggle theme"*/}
            {/*>*/}
            {/*  {darkMode ? <FiMoon size={20} /> : <FiSun size={20} /> }*/}
            {/*</button>*/}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden z-50">
            <Link to="/cart" className="p-2 mr-2 relative">
              <FiShoppingCart
                className={`text-white size-6`}
              />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-500 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md inline-flex items-center justify-center focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <FiX
                  className={`block h-6 w-6 text-white`}
                />
              ) : (
                <FiMenu
                  className={`block h-6 w-6 text-white`}
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className=" md:hidden">
          <div
            className={` ${darkMode ? "bg-black" : "bg-amber-100"} px-2 pt-2 pb-3 space-y-1 z-5000  sm:${darkMode ? "bg-black" : "bg-amber-100"} sm:px-3`}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.to)
                    ? "bg-amber-200 text-black"
                    : `${darkMode ? "text-gray-300 transition-all duration-700 hover:bg-gray-700 hover:text-white" : "text-gray-700 transition-all duration-700 hover:bg-amber-200"}`
                }`}
              >
                {link.label}
              </Link>
            ))}
            {/*<button*/}
            {/*  onClick={() => {*/}
            {/*    toggleTheme();*/}
            {/*    setMobileMenuOpen(false);*/}
            {/*  }}*/}
            {/*  className={`w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-700 ${*/}
            {/*    darkMode*/}
            {/*      ? "text-gray-300 hover:bg-gray-700"*/}
            {/*      : "text-gray-700 hover:bg-amber-200"*/}
            {/*  }`}*/}
            {/*>*/}
            {/*  {darkMode ? "Light Mode" : "Dark Mode"}*/}
            {/*</button>*/}
          </div>
        </div>
      )}
    </nav>
  );
}
