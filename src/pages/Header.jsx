import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 w-full p-7 bg-white/30 backdrop-blur-md z-50">
      <nav className="flex justify-end mr-10 text-sm tracking-wide font-medium gap-10">
        <ul className="flex gap-10">
          <Link to="/" className="cursor-pointer hover:text-blue-500 transition">HOME</Link>
          <Link to="/about" className="cursor-pointer hover:text-blue-500 transition">ABOUT US</Link>
          

          {/* Dropdown */}
          <li className="relative">
            <button
              onMouseEnter={() => setIsOpen(!isOpen)}
              
              className="flex items-center justify-between w-full cursor-pointer hover:text-blue-500 transition"
            >
              <Link to="/services" className="cursor-pointer hover:text-blue-500 transition">SERVICES</Link>
              <svg
                className={`w-3 h-3 ms-2 transition-transform ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 4 4 4-4"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
              <div className="absolute mt-2 w-70 rounded-lg shadow-2xl shadow-blue-500 bg-white divide-y divide-gray-100 ">
                <ul className="py-2 text-sm text-gray-700">
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                      Phishing Detection & Mitigation
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                     Investment Fraud Recovery
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                      Unauthorized Transaction Reversal
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                      Bank Scam Recovery

                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                      Hack Recovery Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                     Drained Crypto Wallet recovery
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                     Customer Phishing Protection
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                     Crypto Rug Pull Recovery
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                      Identity Theft Restoration
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                      Cryptocurrency Scam Recovery
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 hover:text-black hover:scale-105 transition-all ease-in"
                    >
                      General Online Scam Recovery
                    </a>
                  </li> 
                </ul>
                
              </div>
            )}
          </li>

          <Link to="/team" className="cursor-pointer hover:text-blue-500 transition">TEAM</Link>
          <li className="cursor-pointer hover:text-blue-500 transition">TESTIMONIAL</li>
          <Link to="/contact" className="cursor-pointer hover:text-blue-500 transition">CONTACT</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
