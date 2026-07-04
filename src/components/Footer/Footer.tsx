"use client";

import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-black py-10 text-gray-400"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-black text-white">
              GYM<span className="text-red-500">PRO</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Premium Fitness Experience
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6">

            <a href="#home" className="transition hover:text-red-500">
              Home
            </a>

            <a href="#about" className="transition hover:text-red-500">
              About
            </a>

            <a href="#membership" className="transition hover:text-red-500">
              Membership
            </a>

            <a href="#trainers" className="transition hover:text-red-500">
              Trainers
            </a>

            <a href="#gallery" className="transition hover:text-red-500">
              Gallery
            </a>

            <a href="#contact" className="transition hover:text-red-500">
              Contact
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-4">

            <a
              href="#"
              className="rounded-full bg-red-600 p-3 transition hover:scale-110 hover:bg-red-500"
            >
              <FaFacebookF size={18} />
            </a>

            <a
              href="#"
              className="rounded-full bg-red-600 p-3 transition hover:scale-110 hover:bg-red-500"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="#"
              className="rounded-full bg-red-600 p-3 transition hover:scale-110 hover:bg-red-500"
            >
              <FaYoutube size={18} />
            </a>

          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} <span className="text-white">GYM PRO</span>. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}