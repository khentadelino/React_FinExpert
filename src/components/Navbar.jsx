import { Menu, X } from "lucide-react";
import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initialize
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <a
            href="/"
            className={`text-2xl font-bold ${
              scrolled ? "text-blue-600" : "text-white"
            }`}
          >
            FinExpert
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 items-center">
            <li>
              <a
                href="#services"
                className={`transition ${
                  scrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-blue-300"
                }`}
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={`transition ${
                  scrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-blue-300"
                }`}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className={`transition ${
                  scrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-blue-300"
                }`}
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={`transition ${
                  scrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-blue-300"
                }`}
              >
                Contact
              </a>
            </li>
            <button className={`btn ${scrolled ? "btn-primary" : "bg-white hover:bg-blue-600 hover:text-white text-blue-500 font-bold py-3 px-4 rounded w-full transition"}`}>
              Get Started
            </button>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? (
              <X className={scrolled ? "text-black" : "text-white"} />
            ) : (
              <Menu className={scrolled ? "text-black" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-md mt-2 rounded-lg p-4 w-full">
            <ul className="flex flex-col gap-4">
              <li>
                <a href="#services" className="text-gray-700">Services</a>
              </li>
              <li>
                <a href="#about" className="text-gray-700">About</a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-700">Pricing</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-700">Contact</a>
              </li>
              <li>
                <button className="btn btn-primary w-full">Get Started</button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;