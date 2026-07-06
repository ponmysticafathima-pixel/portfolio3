"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-zinc-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold text-white">
          Pon Mystica
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#home" className="hover:text-cyan-400">Home</a>
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#education" className="hover:text-cyan-400">Education</a>
          <a href="#experience" className="hover:text-cyan-400">Experience</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>

        <div className="flex gap-5 text-xl text-white">
          <FaGithub className="cursor-pointer hover:text-cyan-400"/>
          <FaLinkedin className="cursor-pointer hover:text-cyan-400"/>
        </div>

      </div>
    </nav>
  );
}