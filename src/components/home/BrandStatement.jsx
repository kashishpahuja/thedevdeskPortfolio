"use client";

import Link from "next/link";
import { FiArrowUpRight, FiMail, FiGlobe } from "react-icons/fi";
import TextLoop from "../common/TextLoop";
import MagneticButton from "@/components/common/MagneticButton";

const TECH_STACK_LOOP =
  "Next.js ✦ MERN Stack ✦ React ✦ Node.js ✦ Express ✦ MongoDB ✦ GSAP ✦ Framer Motion ✦ Tailwind CSS ✦ JavaScript";

const QUICK_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Selected Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden bg-ink text-white"
      aria-label="Portfolio Footer"
    >
      {/* Absolute Background TextLoop Layer (Zero Extra Height) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-20"
        aria-hidden="true"
      >
        <TextLoop
          text={TECH_STACK_LOOP}
          shape="wave"
          speed={90}
          direction="forward"
          separator="✦"
          curviness={90}
          tilt={-8}
          fontSize={46}
          fontWeight={800}
          letterSpacing={2}
          uppercase
          ribbon
          ribbonColor="#C62828"
          ribbonWidth={86}
          color="#FFFFFF"
          edgeFade={0.15}
          cross={false}
          draggable={false}
          scrollBoost={0}
          outline={false}
          pauseOnHover={false}
          className="h-full w-full"
        />
      </div>

      {/* Main CTA Block */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-20 pb-16 md:px-14 md:pt-28 md:pb-20">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/15 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand">
              AVAILABLE FOR FREELANCE &amp; FULL-STACK PROJECTS
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,5.5vw,4.75rem)] font-extrabold leading-[1.02] tracking-tight">
              Have an Idea? Let&apos;s Build It Right.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 md:text-base">
              From custom Next.js websites and interactive UI/UX to scalable
              MERN applications, admin portals, and e-commerce platforms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
           <MagneticButton
  href="mailto:pahujakashish18@gmail.com?subject=Project%20Inquiry"
  variant="white"
>
  START A PROJECT
</MagneticButton>
          </div>
        </div>


        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Kashish Pahuja. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS, GSAP &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}