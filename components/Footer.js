"use client";
import { FaLinkedin, FaGithub } from "react-icons/fa"; // npm install react-icons

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-transparent py-6 px-8 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-row justify-between items-center">
        
        {/* Social Icons - Left Side */}
        <div className="flex items-center gap-5">
          <a 
            href="https://www.linkedin.com/in/mehakveer-singh-1b116127a/" 
            target="_blank" 
            className="text-zinc-400 hover:text-white transition-colors text-xl"
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://github.com/MehakSingh123" 
            target="_blank" 
            className="text-zinc-400 hover:text-white transition-colors text-xl"
          >
            <FaGithub />
          </a>
        </div>

        {/* Copyright - Right Side */}
        <div className="text-[11px] md:text-xs text-zinc-500 font-light tracking-widest">
          © {currentYear} MEHAK. ALL RIGHTS RESERVED.
        </div>

      </div>
    </footer>
  );
}