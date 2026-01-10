import React from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Doctor Appointment
          </h2>
          <p className="text-sm leading-relaxed">
            Book doctor appointments easily and quickly.  
            Find trusted doctors and manage your health online.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Quick Links
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Doctors</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Contact
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <a href="tel:8669200959" className="hover:text-white">
                8669200959
              </a>
            </div>

            <div className="flex items-center gap-2">
              <Mail size={16} />
              <a
                href="mailto:jgajanan095@gmail.com"
                className="hover:text-white"
              >
                jgajanan095@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Maharashtra, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 py-4 px-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>
          © {new Date().getFullYear()} Doctor Appointment. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-3 md:mt-0">
          <Facebook className="hover:text-white cursor-pointer" size={18} />
          <Instagram className="hover:text-white cursor-pointer" size={18} />
          <Twitter className="hover:text-white cursor-pointer" size={18} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
