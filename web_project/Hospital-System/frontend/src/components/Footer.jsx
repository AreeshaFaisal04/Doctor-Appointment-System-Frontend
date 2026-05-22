import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-200 to-blue-300 text-white py-16 mt-10  shadow-xl">
      <div className="w-11/12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-16 text-center md:text-left">

       
          <div className="space-y-4 ml-10">
            <img src={assets.logo} alt="Logo" className="w-40 mx-auto md:mx-0" />
            <p className="text-white/90 leading-relaxed">
              A streamlined platform designed to simplify healthcare access. It allows
              patients to book appointments, view doctor availability, manage medical
              records, and receive timely reminders.
            </p>
          </div>

          <div className="space-y-4 mt-20 ml-10">
            <h3 className="text-xl font-semibold tracking-wide border-b border-white/30 pb-1 inline-block">
              COMPANY
            </h3>
            <ul className="space-y-4 text-white/80">
              <li className="hover:text-white cursor-pointer transition">Home</li>
              <li className="hover:text-white cursor-pointer transition">About Us</li>
              <li className="hover:text-white cursor-pointer transition">Delivery</li>
              <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
            </ul>
          </div>

          <div className="space-y-4 mt-20">
            <h3 className="text-xl font-semibold tracking-wide border-b border-white/30 pb-1 inline-block">
              GET IN TOUCH
            </h3>
            <ul className="space-y-2 text-white/80">
              <li className="hover:text-white transition cursor-pointer">+6-212-456-7890</li>
              <li className="hover:text-white transition cursor-pointer">medappoint@gmail.com</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="w-11/12 mx-auto mt-10 border-t border-white/30"></div>

      <p className="text-center mt-6 text-white/80 text-sm tracking-wide">
        © 2025 Medappoint.com — All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
