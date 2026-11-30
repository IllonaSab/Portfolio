"use client";

import React from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#F6F2EC]/90 backdrop-blur-md border-b border-[#E5DFD6]">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo IS */}
        <a href="#" className="flex items-center shrink-0" aria-label="Accueil">
          <Image
            src="/logo.svg"
            alt="Logo Illona Saboundjian"
            width={96}
            height={44}
            className="h-10 w-auto object-contain mix-blend-multiply"
            priority
          />
        </a>

        {/* Navigation centrale */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]">
          <a href="#projets" className="hover:text-[#18181B] transition-colors">
            Projets
          </a>
          <a href="#experience" className="hover:text-[#18181B] transition-colors">
            Parcours
          </a>
          <a href="#stack" className="hover:text-[#18181B] transition-colors">
            Stack
          </a>
          <a href="#contact" className="hover:text-[#18181B] transition-colors">
            Contact
          </a>
        </nav>

        {/* Liens rapides */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            <img src="/github.svg" alt="GitHub" className="w-5 h-5 object-contain" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            <img src="/linkedin.svg" alt="LinkedIn" className="w-5 h-5 object-contain" />
          </a>
          <a
            href="#contact"
            className="ml-1 hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-[#18181B] text-[#F6F2EC] hover:bg-[#C46851] transition-colors"
          >
            Me contacter
          </a>
        </div>
      </div>
    </header>
  );
}