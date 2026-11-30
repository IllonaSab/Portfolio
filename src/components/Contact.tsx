"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C46851] mb-2">
          04 / Contact
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] mb-4">
          Discutons !
        </h2>
        <p className="text-base text-[#52525B] max-w-xl mb-8 leading-relaxed">
          Disponible immédiatement en CDI/CDD {PROFILE.location}. Copiez mon adresse e-mail ou retrouvez mon parcours complet ci-dessous.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-12">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold bg-[#18181B] text-[#F6F2EC] hover:bg-[#C46851] transition-colors cursor-pointer"
          >
            <span>
              {copied ? "Adresse e-mail copiée !" : PROFILE.email}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-8 text-sm font-medium text-[#52525B]">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#18181B] transition-colors"
          >
            <img src="/github.svg" alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#18181B] transition-colors"
          >
            <img src="/linkedin.svg" alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#C46851] transition-colors"
          >
            <span>Télécharger le CV</span>
            <img
              src="/fleche.svg"
              alt=""
              aria-hidden="true"
              className="w-3 h-3 object-contain -rotate-90"
            />
          </a>
        </div>
      </div>
    </section>
  );
}