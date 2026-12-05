"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";
import { navLinks } from "@/data/navigation";
import Logo from "@/components/common/Logo";

const workTracks = [
  {
    title: "Website UI / UX Design",
    href: "#work",
    items: "Wireframes · Design Systems · High-Contrast Layouts · Responsive Prototyping",
  },
  {
    title: "Next.js & React Web Apps",
    href: "#work",
    items: "Custom Frontends · Tailwind CSS · SSR & SEO · Interactive User Flows",
  },
  {
    title: "E-Commerce Storefronts",
    href: "#work",
    items: "Product Catalogs · Cart & Checkout · Razorpay Integration · Mobile UX",
  },
  {
    title: "Full-Stack & Admin Portals",
    href: "#work",
    items: "Node.js & Express · MongoDB · JWT Auth · Custom Client Dashboards",
  },
  {
    title: "Motion & Scroll Storytelling",
    href: "#work",
    items: "GSAP ScrollTrigger · Framer Motion · 3D Carousels · Micro-Interactions",
  },
  {
    title: "Brand & Agency Websites",
    href: "#work",
    items: "Corporate Portals · Healthcare & Hospitality · Landing Pages · Speed Optimization",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#top");

  useEffect(() => {
    let raf = 0;

    const check = () => {
      raf = 0;
      setScrolled((s) => {
        const n = window.scrollY > window.innerHeight * 0.6;
        return n === s ? s : n;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setWorkOpen(false);
    setHover(null);
  }, [pathname]);

  const pill = pathname !== "/" || scrolled;

  const isActive = (href) => activeHash === href;

  const isWorkMenu = (label) =>
    label.toLowerCase().includes("work") ||
    label.toLowerCase().includes("project") ||
    label.toLowerCase().includes("service");

  return (
    <header className="absolute left-3 top-3 z-50 md:left-5 md:top-5">
      <nav
        aria-label="Primary"
        onMouseLeave={() => {
          setHover(null);
          setWorkOpen(false);
        }}
        className={`notch notch-tl relative transition-all duration-500 ${
          pill
            ? "is-pill rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.14)] ring-1 ring-black/5"
            : "rounded-br-[22px]"
        }`}
      >
        {/* Main Navigation */}
        <div
          className={`flex items-center gap-3 md:gap-5 ${
            pill
              ? "py-2 pl-5 pr-2"
              : "py-3 pl-4 pr-3 md:py-3.5 md:pl-5 md:pr-5"
          }`}
        >
          <Link
            href="#top"
            onClick={() => setActiveHash("#top")}
            aria-label="Kashish Pahuja Portfolio Home"
          >
            <Logo className="h-6 md:h-7" />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              const hasDropdown = isWorkMenu(l.label);

              return (
                <li key={l.label} className="relative">
                  {hasDropdown ? (
                    <button
                      type="button"
                      onMouseEnter={() => {
                        setHover(l.label);
                        setWorkOpen(true);
                      }}
                      onClick={() => setWorkOpen((v) => !v)}
                      aria-expanded={workOpen}
                      className={`relative z-10 flex items-center gap-1 px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                        workOpen || hover === l.label || active
                          ? "text-brand"
                          : "text-ink/75"
                      }`}
                    >
                      {l.label}
                      <FiChevronDown
                        className={`transition-transform duration-300 ${
                          workOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={l.href}
                      onMouseEnter={() => {
                        setHover(l.label);
                        setWorkOpen(false);
                      }}
                      onClick={() => setActiveHash(l.href)}
                      className={`relative z-10 block px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                        active || hover === l.label
                          ? "text-brand"
                          : "text-ink/75"
                      }`}
                    >
                      {l.label}
                    </Link>
                  )}

                  {hover === l.label && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-brand/10"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}

                  {active && !hasDropdown && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile Toggle */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-4 bg-white transition ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-4 bg-white transition ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* Desktop Mega Dropdown */}
        <AnimatePresence>
          {workOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full mx-3 hidden w-[min(880px,90vw)] overflow-hidden rounded-2xl border border-brand/10 bg-white p-6 shadow-[0_20px_70px_rgba(26,15,15,0.15)] md:block"
            >
              {/* Dropdown Header */}
              <div className="mb-5 flex items-end justify-between border-b border-brand/10 pb-5">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
                    Kashish Pahuja · Portfolio
                  </p>
                  <h3 className="text-xl font-semibold text-ink">
                    Website UI/UX & Full-Stack Craft
                  </h3>
                  <p className="mt-1 text-xs text-ink/55">
                    Design · Systems · Motion · Engineering
                  </p>
                </div>

                <Link
                  href="#work"
                  onClick={() => {
                    setActiveHash("#work");
                    setWorkOpen(false);
                  }}
                  className="flex items-center gap-1 text-xs font-semibold text-brand transition hover:text-brand-deep"
                >
                  Explore Selected Work <FiArrowUpRight />
                </Link>
              </div>

              {/* Work Tracks */}
              <div className="grid grid-cols-3 gap-x-4 gap-y-2">
                {workTracks.map((track) => (
                  <Link
                    key={track.title}
                    href={track.href}
                    onClick={() => {
                      setActiveHash("#work");
                      setWorkOpen(false);
                    }}
                    className="group rounded-xl p-3 transition-colors duration-300 hover:bg-paper"
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <h4 className="text-sm font-bold text-ink transition group-hover:text-brand">
                        {track.title}
                      </h4>

                      <FiArrowUpRight className="shrink-0 text-sm text-brand opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </div>

                    <p className="text-xs leading-[1.8] text-ink/70 transition group-hover:text-ink/75">
                      {track.items}
                    </p>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute left-0 top-full mt-2 max-h-[80vh] w-[min(340px,90vw)] overflow-y-auto rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5 md:hidden"
            >
              {navLinks.map((l) => {
                const hasDropdown = isWorkMenu(l.label);

                return (
                  <div key={l.label}>
                    {hasDropdown ? (
                      <>
                        <button
                          onClick={() => setWorkOpen((v) => !v)}
                          className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-ink"
                          aria-expanded={workOpen}
                        >
                          {l.label}
                          <FiChevronDown
                            className={`transition-transform duration-300 ${
                              workOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {workOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-1 pb-2 pl-3">
                                {workTracks.map((track) => (
                                  <Link
                                    key={track.title}
                                    href={track.href}
                                    onClick={() => {
                                      setActiveHash("#work");
                                      setOpen(false);
                                    }}
                                    className="block rounded-lg px-4 py-2.5 text-xs font-medium text-ink/75 transition hover:bg-[#F4F2ED] hover:text-brand"
                                  >
                                    {track.title}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={l.href}
                        onClick={() => {
                          setActiveHash(l.href);
                          setOpen(false);
                        }}
                        className={`block rounded-xl px-4 py-3 text-sm font-semibold ${
                          isActive(l.href)
                            ? "bg-brand/10 text-brand"
                            : "text-ink/80"
                        }`}
                      >
                        {l.label}
                      </Link>
                    )}
                  </div>
                );
              })}

              <Link
                href="#contact"
                onClick={() => {
                  setActiveHash("#contact");
                  setOpen(false);
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#101C2B] px-4 py-3 text-sm font-semibold text-white"
              >
                Let&apos;s Talk <FiArrowUpRight />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}