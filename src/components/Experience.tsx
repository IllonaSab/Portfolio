"use client";

import React from "react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 border-b border-[#E2DBD0]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C46851] mb-2">
            02 / Parcours
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
            Expérience &amp; Formation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Expérience (7 cols) */}
          <div className="lg:col-span-7 space-y-10">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <p className="text-xs text-[#71717A] mb-1">
                  {exp.period} - {exp.location}
                </p>
                <h3 className="text-xl font-bold text-[#18181B]">
                  {exp.role}
                </h3>
                <p className="text-base font-medium text-[#C46851] mb-4">
                  {exp.company}
                </p>

                <p className="text-[15px] text-[#27272A] leading-relaxed mb-4">
                  {exp.summary}
                </p>

                <ul className="space-y-2.5 text-sm text-[#52525B] mb-5">
                  {exp.achievements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-[#C46851] font-medium shrink-0">-</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-[#71717A]">
                  {exp.stack.join(" - ")}
                </p>
              </div>
            ))}
          </div>

          {/* Formation (5 cols) */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#E2DBD0] lg:pl-10 space-y-8">
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#71717A]">
              Formation
            </h3>

            {EDUCATION.map((edu, idx) => (
              <div key={idx}>
                <p className="text-xs text-[#C46851] mb-1">
                  {edu.period}
                </p>
                <h4 className="text-base font-bold text-[#18181B]">
                  {edu.degree}
                </h4>
                <p className="text-sm text-[#52525B] mt-0.5">{edu.school}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}