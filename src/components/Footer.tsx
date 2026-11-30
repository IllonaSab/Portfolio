import React from "react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-auto py-8 px-6 border-t border-[#E2DBD0] text-xs text-[#71717A]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>
          © {PROFILE.name}.
        </p>
        <p>Next.js, TypeScript &amp; Tailwind CSS.</p>
      </div>
    </footer>
  );
}