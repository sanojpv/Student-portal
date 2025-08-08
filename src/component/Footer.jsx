import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Portal Name */}
        <div>
          <h1 className="text-2xl font-bold">🎓 Edu Portal</h1>
          <p className="text-gray-300 text-sm">
            Empowering students with knowledge and resources.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Courses</a>
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="#" target="_blank" rel="noreferrer" className="hover:text-blue-500">
            <Facebook size={22} />
          </a>
          <a href="#" target="_blank" rel="noreferrer" className="hover:text-blue-500">
            <Twitter size={22} />
          </a>
          <a href="#" target="_blank" rel="noreferrer" className="hover:text-pink-500">
            <Instagram size={22} />
          </a>
          <a href="#" target="_blank" rel="noreferrer" className="hover:text-blue-500">
            <Linkedin size={22} />
          </a>
          <a href="#" target="_blank" rel="noreferrer" className="hover:text-red-500">
            <Youtube size={22} />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-6 text-center text-gray-400 text-sm border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Edu Portal. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
