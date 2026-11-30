"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/data/portfolio";

const PROJECT_BACKGROUNDS: Record<string, { src: string; darkText: boolean }> = {
  healis: { src: "/healis.svg", darkText: true },
  "esme-ai": { src: "/streaming.svg", darkText: true },
  ticketing: { src: "/ticketing.svg", darkText: false },
  marketium: { src: "/marketium.svg", darkText: true },
};

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = PROJECTS[activeIndex];

  const currentBg = PROJECT_BACKGROUNDS[activeProject.id] ?? {
    src: "/healis.svg",
    darkText: true,
  };

  return (
    <section id="projets" className="py-24 sm:py-32 px-6 border-b border-[#E2DBD0]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C46851] mb-2">
            Sélection de travaux
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
            Projets <span className="text-[#C46851]">choisis</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Liste interactive à gauche */}
          <div className="lg:col-span-5 divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0]">
            {PROJECTS.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="w-full text-left py-6 flex items-center justify-between gap-4 group cursor-pointer transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="text-xs text-[#71717A]">
                        0{index + 1}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          project.featured ? "text-[#C46851]" : "text-[#71717A]"
                        }`}
                      >
                        - {project.tag}
                      </span>
                    </div>
                    <h3
                      className={`text-xl sm:text-2xl font-bold transition-all duration-200 ${
                        isActive
                          ? "text-[#C46851] translate-x-1"
                          : "text-[#18181B] group-hover:text-[#C46851]"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#71717A] mt-1 line-clamp-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all shrink-0 ${
                      isActive
                        ? "bg-[#C46851] border-[#C46851]"
                        : "border-[#D4CCC0]"
                    }`}
                  >
                    <img
                      src="/fleche.svg"
                      alt=""
                      aria-hidden="true"
                      className={`w-3 h-3 object-contain rotate-180 transition-all ${
                        isActive ? "invert" : "opacity-60"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panneau d'étude de cas dynamique à droite */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="rounded-[28px] bg-[#FCFBF9] border border-[#E2DBD0] overflow-hidden"
              >
                <div className="h-44 sm:h-52 w-full p-7 flex flex-col justify-between relative overflow-hidden">
                  <img
                    src={currentBg.src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="flex items-center justify-between relative z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#F6F2EC]/90 text-[#18181B]">
                      0{activeIndex + 1} - {activeProject.tag}
                    </span>

                    <div className="flex items-center gap-2">
                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Code GitHub"
                          className="p-2.5 rounded-full bg-[#F6F2EC]/90 hover:bg-[#F6F2EC] transition-colors"
                        >
                          <img
                            src="/github.svg"
                            alt="GitHub"
                            className="w-4 h-4 object-contain"
                          />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3
                      className={`text-2xl sm:text-3xl font-bold ${
                        currentBg.darkText ? "text-[#18181B]" : "text-[#F6F2EC]"
                      }`}
                    >
                      {activeProject.title}
                    </h3>
                  </div>
                </div>

                <div className="p-7 sm:p-9">
                  <p className="text-sm font-medium text-[#C46851] mb-3">
                    {activeProject.subtitle}
                  </p>
                  <p className="text-[15px] text-[#27272A] leading-relaxed mb-6">
                    {activeProject.description}
                  </p>

                  <ul className="space-y-2.5 mb-7 text-sm text-[#52525B]">
                    {activeProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#C46851] font-medium shrink-0">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-5 border-t border-[#EFE9DF] flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-[#F6F2EC] text-[#3F3F46]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}