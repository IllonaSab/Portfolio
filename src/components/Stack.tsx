"use client";

import React from "react";
import { STACK } from "@/data/portfolio";

export default function Stack() {
  return (
    <section id="stack" className="py-24 px-6 border-b border-[#E2DBD0]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C46851] mb-2">
            03 / Compétences
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
            Stack technique
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
          {STACK.map((category) => (
            <div key={category.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#71717A] pb-3 mb-4 border-b border-[#E2DBD0]">
                {category.title}
              </h3>
              <ul className="space-y-2 text-[15px] font-medium text-[#18181B]">
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}