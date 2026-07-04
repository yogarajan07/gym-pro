"use client";

import { useEffect, useState } from "react";
import { Menu, X, Dumbbell } from "lucide-react";

const links = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Membership", id: "membership" },
  { name: "Trainers", id: "trainers" },
  { name: "Gallery", id: "gallery" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 20);

      links.forEach((link) => {
        const section = document.getElementById(link.id);

        if (!section) return;

        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActive(link.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scroll
          ? "bg-black/70 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div
          className="flex cursor-pointer items-center gap-2"
          onClick={() => scrollToSection("home")}
        >
          <Dumbbell className="text-red-500" size={32} />
          <h1 className="text-2xl font-black text-white">
            GYM<span className="text-red-500">PRO</span>
          </h1>
        </div>

        {/* Desktop */}
        <nav className="hidden gap-8 md:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`transition ${
                active === link.id
                  ? "text-red-500"
                  : "text-gray-300 hover:text-red-500"
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        <a
  href="#membership"
  className="hidden rounded-full bg-red-600 px-6 py-3 font-bold transition hover:bg-red-500 md:block"
>
  Join Now
</a>

        {/* Mobile */}
        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {open && (
        <div className="bg-black md:hidden">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full border-b border-zinc-800 px-6 py-4 text-left text-white hover:bg-zinc-900"
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}