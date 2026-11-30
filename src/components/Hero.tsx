"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const MARQUEE_ITEMS = [
  "Full Stack TypeScript",
  "React & Next.js",
  "React Native / Expo",
  "Node.js & PostgreSQL",
  "Intégration IA",
  "UI / UX Soignée",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-24">
      <div className="max-w-5xl mx-auto px-6 pb-20 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#52525B] mb-8">
            <span className="h-2 w-2 rounded-full bg-[#C46851]" />
            <span>{PROFILE.availability}</span>
            <span className="text-[#C7BEB2]">-</span>
            <span>{PROFILE.location}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#18181B] leading-[1.12] mb-8">
            Illona Saboundjian,{" "}
            <span className="text-[#C46851]">développeuse full stack</span>{" "}
            entre rigueur technique &amp; design soigné.
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-4">
            <p className="md:col-span-7 text-base sm:text-lg text-[#52525B] leading-relaxed">
              Diplômée d&apos;un Master Full Stack (RNCP Niveau 7) avec 3 ans d&apos;expérience en entreprise chez Esmé Solutions. Je conçois des applications web et mobiles fluides, de l&apos;architecture API jusqu&apos;aux micro-interactions.
            </p>

            <div className="md:col-span-5 flex flex-wrap md:justify-end items-center gap-3">
              <a
                href="#projets"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-medium bg-[#18181B] text-[#F6F2EC] hover:bg-[#C46851] transition-colors"
              >
                <span>Explorer mes projets</span>
                <img
                  src="/fleche.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-3.5 h-3.5 object-contain invert rotate-180"
                />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium border border-[#D4CCC0] text-[#18181B] hover:border-[#C46851] hover:text-[#C46851] transition-colors"
              >
                <span>CV (PDF)</span>
                <img
                  src="/fleche.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-3 h-3 object-contain rotate-180"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="border-y border-[#E2DBD0] bg-[#EFE9DF]/60 py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-sm">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="text-base font-medium text-[#18181B]">
                {item}
              </span>
              <span className="text-[#C46851] font-medium">-</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}