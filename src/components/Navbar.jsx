import React, { useState, useEffect } from "react";
import { Menu, X, User, Wrench, FolderGit2, GraduationCap, Mail } from "lucide-react"; // icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-gray-900 shadow-lg" : "bg-gray-900/70"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-400">Dheeraj Kumar</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm items-center">
          <li>
            <a href="#about" className="flex items-center gap-2 hover:text-blue-400">
              <User size={16} /> About
            </a>
          </li>
          <li>
            <a href="#skills" className="flex items-center gap-2 hover:text-blue-400">
              <Wrench size={16} /> Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="flex items-center gap-2 hover:text-blue-400">
              <FolderGit2 size={16} /> Projects
            </a>
          </li>
          <li>
            <a href="#education" className="flex items-center gap-2 hover:text-blue-400">
              <GraduationCap size={16} /> Education
            </a>
          </li>
          <li>
            <a href="#contact" className="flex items-center gap-2 hover:text-blue-400">
              <Mail size={16} /> Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-200 hover:text-blue-400"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-900">
          <ul className="flex flex-col items-center gap-6 py-6 text-sm">
            <li>
              <a onClick={toggleMenu} href="#about" className="flex items-center gap-2 hover:text-blue-400">
                <User size={16} /> About
              </a>
            </li>
            <li>
              <a onClick={toggleMenu} href="#skills" className="flex items-center gap-2 hover:text-blue-400">
                <Wrench size={16} /> Skills
              </a>
            </li>
            <li>
              <a onClick={toggleMenu} href="#projects" className="flex items-center gap-2 hover:text-blue-400">
                <FolderGit2 size={16} /> Projects
              </a>
            </li>
            <li>
              <a onClick={toggleMenu} href="#education" className="flex items-center gap-2 hover:text-blue-400">
                <GraduationCap size={16} /> Education
              </a>
            </li>
            <li>
              <a onClick={toggleMenu} href="#contact" className="flex items-center gap-2 hover:text-blue-400">
                <Mail size={16} /> Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
