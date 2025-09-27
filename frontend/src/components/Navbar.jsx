import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ["Home", "About", "Services", "Contact"];

  return (
    <>
      <nav className="bg-black fixed w-full z-30"> {/* lower z so drawer can appear above */}
        <div className="max-w-7xl mx-auto flex items-center px-12 py-3">
          {/* Logo (left) */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-[#FFA725]">
              MyLogo
            </a>
          </div>

          {/* Links (center on md+) */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="relative group inline-block text-white hover:text-[#FFA725] transition"
              >
                <span>{link}</span>
                {/* underline */}
                <span className="absolute left-0 -bottom-1 h-[2px] bg-[#FFA725] w-0 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Buttons (right on md+) */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-4 py-2 rounded-lg bg-white text-black hover:bg-[#FFA725] hover:text-white transition">
              Login
            </button>
            <button className="px-4 py-2 rounded-lg bg-[#FFA725] text-white hover:bg-white hover:text-[#FFA725] transition border border-[#FFA725]">
              Signup
            </button>
          </div>

          {/* Hamburger (mobile) */}
          <div className="md:hidden ml-auto">
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              className="text-white"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay (click to close) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* Side drawer (right) */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 max-w-sm bg-white z-50 transform transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex items-center justify-between border-b">
          <a href="#" className="text-xl font-bold text-[#FFA725]">
            MyLogo
          </a>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="text-black"
          >
            <X size={28} />
          </button>
        </div>

        <div className="p-6 flex flex-col space-y-4">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="relative group inline-block text-black text-lg hover:text-[#FFA725]"
            >
              <span>{link}</span>
              <span className="absolute left-0 -bottom-1 h-[2px] bg-[#FFA725] w-0 group-hover:w-full transition-all duration-300" />
            </a>
          ))}

          <button className="mt-4 px-4 py-2 rounded-lg border">Login</button>
          <button className="px-4 py-2 rounded-lg bg-[#FFA725] text-white">
            Signup
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
