"use client";
import { useEffect } from "react";

export default function Navbar() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
  ];

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between fixed w-full top-0 z-50 shadow-md">
      <div
        className="font-bold text-lg cursor-pointer"
        onClick={() => scrollToSection("home")}
      >
        TechNova
      </div>
      <div className="flex gap-4">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className="hover:underline"
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
