import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 ">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Logo / About */}
        <div>
          <h2 className="text-2xl font-bold text-primary">MyLogo</h2>
          <p className="mt-3 text-gray-400 text-sm">
            Empowering UPSC aspirants with quality content and practice modules.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <a href="#" className="text-gray-400 hover:text-primary">Home</a>
          <a href="#" className="text-gray-400 hover:text-primary">About</a>
          <a href="#" className="text-gray-400 hover:text-primary">Modules</a>
          <a href="#" className="text-gray-400 hover:text-primary">Contact</a>
        </div>

        {/* Social Links + Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="hover:text-primary"><Facebook strokeWidth={1.5} className="w-6 h-6" /></a>
            <a href="#" className="hover:text-primary"><Twitter strokeWidth={1.5} className="w-6 h-6" /></a>
            <a href="#" className="hover:text-primary"><Instagram strokeWidth={1.5} className="w-6 h-6" /></a>
            <a href="#" className="hover:text-primary"><Linkedin strokeWidth={1.5} className="w-6 h-6" /></a>
          </div>

          {/* Newsletter Subscribe */}
          <h3 className="text-lg font-semibold mb-2">Subscribe to our Newsletter</h3>
          <form className="flex flex-col sm:flex-row justify-center items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-md border-1 border-white w-full sm:w-auto focus:outline-none text-black"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-primary text-white rounded-md hover:bg-secondary transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} MyLogo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
