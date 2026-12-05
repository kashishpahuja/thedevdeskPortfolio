"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE_STEPS = [
  {
    num: "01",
    period: "Dec 2024 – Present",
    company: "Digital Paaji",
    role: "Full Stack Developer",
    description:
      "Crafting dynamic web applications with Next.js, React, Node.js, and JavaScript — from payment-integrated appointment platforms to custom, user-centric business websites.",
  },
  {
    num: "02",
    period: "Sep 2024 – Nov 2024",
    company: "Future IT Touch Pvt. Ltd.",
    role: "MERN Stack Developer",
    description:
      "Built end-to-end full-stack applications including an online restaurant food delivery platform with React UI, menu browsing, order placement, and Node.js + MongoDB data handling.",
  },
  {
    num: "03",
    period: "Jan 2024 – Aug 2024",
    company: "Netmax Technologies",
    role: "MERN Stack Developer Intern",
    description:
      "Developed full-stack MERN applications such as a To-Do web app and a Netflix clone, mastering front-end to back-end integration and scalable web architecture.",
  },
];

export default function ProcessTimeline() {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(".pt-line", { scaleX: 1, scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () =>
        gsap.fromTo(
          ".pt-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left",
            scrollTrigger: {
              trigger: ".pt-grid",
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        )
      );
      mm.add("(max-width: 767px)", () =>
        gsap.fromTo(
          ".pt-line",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: ".pt-grid",
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        )
      );
      gsap.from(".pt-step", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".pt-grid", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={root}
      className="bg-white px-5 py-24 text-ink md:px-14 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-4 text-xs font-bold tracking-[0.28em] text-brand">
          WORK EXPERIENCE
        </p>
        <h2 className="max-w-3xl text-[clamp(2rem,5vw,4.5rem)] font-extrabold leading-[1] tracking-tight">
          Hands-On Engineering. From Concept to Production.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/70 md:text-base">
          Bringing ideas to life through real-world projects that bridge the gap
          between innovation and execution.
        </p>

        <div className="pt-grid relative mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-10">
          <span
            className="pt-line absolute left-[11px] top-0 h-full w-0.5 bg-brand md:left-0 md:right-0 md:top-[11px] md:h-0.5 md:w-full"
            aria-hidden="true"
          />
          {EXPERIENCE_STEPS.map((item) => (
            <article key={item.num} className="pt-step relative pl-10 md:pl-0 md:pt-12">
              <span
                className="absolute left-0 top-1 h-6 w-6 rounded-full border-2 border-brand bg-white md:top-0"
                aria-hidden="true"
              />
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-5xl font-extrabold text-ink/15">{item.num}</p>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                  {item.period}
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                {item.company}
              </h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-ink/60">
                {item.role}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}