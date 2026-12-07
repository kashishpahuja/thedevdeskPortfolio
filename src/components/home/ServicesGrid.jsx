"use client";

import { useEffect, useState } from "react";
import FlexCarousel from "./FlexCarousel";

const FLEX_CAROUSEL_CSS = `
.flex-carousel {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  overscroll-behavior: contain;
  outline: none;
}

.flex-carousel[data-hover='open'] {
  cursor: zoom-in;
}

.flex-carousel[data-hover='close'] {
  cursor: zoom-out;
}

.flex-carousel[data-dragging] {
  cursor: grabbing;
}

.flex-carousel:focus-visible {
  box-shadow: inset 0 0 0 2px rgba(128, 128, 140, 0.55);
}

.flex-carousel__caption {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% + var(--flex-carousel-half) * var(--flex-carousel-lift, 1) + 22px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0 16px;
  pointer-events: none;
  text-align: center;
  animation: flex-carousel-reveal 900ms ease both;
}

.flex-carousel__title {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 100%;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.35;
  animation: flex-carousel-title 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

.flex-carousel__subtitle {
  font-weight: 400;
  opacity: 0.6;
}

.flex-carousel__count {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  opacity: 0.5;
  transition: opacity 400ms ease;
}

.flex-carousel__count[data-hidden] {
  opacity: 0;
}

.flex-carousel__digits {
  display: inline-flex;
}

.flex-carousel__digit {
  display: inline-block;
  height: 1em;
  overflow: hidden;
}

.flex-carousel__reel {
  display: flex;
  flex-direction: column;
  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

.flex-carousel__reel span {
  height: 1em;
}

.flex-carousel__slash {
  opacity: 0.6;
}

.flex-carousel__live {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@keyframes flex-carousel-title {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes flex-carousel-reveal {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .flex-carousel__caption,
  .flex-carousel__title {
    animation: none;
  }

  .flex-carousel__reel {
    transition: none;
  }
}
`;

const WEBSITE_GALLERY = [
  {
    src: "/images/websites/manjit.webp",
    alt: "Manjit4Caledon Website",
    title: "Manjit4Caledon",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/m.webp",
    alt: "M Website Project",
    title: "M Website Project",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/daf.webp",
    alt: "Dr. Aulakh Foods Website",
    href: "https://draulakhfoods.com",
    title: "Dr. Aulakh Foods",
    subtitle: "Visit live site",
  },
  {
    src: "/images/websites/portfolio.webp",
    alt: "Digimagnifiko Website",
    href: "https://www.digimagnifiko.com/",
    title: "Digimagnifiko",
    subtitle: "Visit live site",
  },
  {
    src: "/images/websites/sr.webp",
    alt: "SR Website",
    title: "SR Web Experience",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/dp.webp",
    alt: "Digital Paaji Website",
    href: "https://portfolio.digitalpaaji.com/projects/website-ui-ux",
    title: "Digital Paaji",
    subtitle: "Visit live site",
  },
  {
    src: "/images/websites/begum1.webp",
    alt: "Begum Brand Website",
    title: "Begum's Makeover",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/royalpalm.webp",
    alt: "Royal Palm Resort Website",
    title: "Royal Palm Resort",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/shudyam.webp",
    alt: "Shudyam Website",
    title: "Shudyam",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/fleet.webp",
    alt: "Fleet Management Platform",
    title: "Fleet Management",
    subtitle: "Preview only",
  },

  {
    src: "/images/websites/prodsol.webp",
    href:"https://prodsolbiotech.com/",
    alt: "Prodsol Biotech Website",
    title: "Prodsol Biotech",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/cogan.webp",
    alt: "Cogan Website",
    title: "Cogan",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/hammer.webp",
    alt: "Hammer Security Website",
    title: "Hammer Security",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/hammer1.webp",
    alt: "Hammer Website Experience",
    title: "Hammer Web Experience",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/shudyam2.webp",
    alt: "Shudyam Platform",
    title: "Shudyam Platform",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/smsworld.webp",
    alt: "SMS World Platform",
    title: "SMS World",
    subtitle: "Preview only",
  },
  {
    src: "/images/websites/spareon.webp",
    alt: "SpareOn India Website",
    href: "https://spareonindia.com/",
    title: "SpareOn India",
    subtitle: "Visit live site",
  },
];

export default function ServicesGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentItem = WEBSITE_GALLERY[activeIndex] || WEBSITE_GALLERY[0];

  // Redirects only when the active slide has an href; items without href stay unclickable
  useEffect(() => {
    const onClick = (e) => {
      const carouselEl = e.target.closest?.(".flex-carousel");
      if (!carouselEl || !currentItem?.href) return;
      window.open(currentItem.href, "_blank", "noopener,noreferrer");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [currentItem]);

  return (
    <section
      id="work"
      className="bg-paper px-3 py-24 text-ink md:px-5 md:py-36"
    >
      <style>{FLEX_CAROUSEL_CSS}</style>

      <div className="mx-auto">
        <div className="mb-14 grid gap-6 px-2 md:mb-20 md:grid-cols-12 md:px-6">
          <p className="text-xs font-bold tracking-[0.28em] text-brand md:col-span-12">
            WEBSITE UI/UX &amp; WEB BUILDS · KASHISH PAHUJA
          </p>
          <h2 className="text-[clamp(2.2rem,5.5vw,5rem)] font-extrabold leading-[1] tracking-tight md:col-span-8">
            Selected Websites, Portals &amp; Interfaces.
          </h2>
          <p className="max-w-sm self-end text-sm leading-relaxed text-ink/70 md:col-span-4">
            Immersive web experiences, storefronts, and dashboards. Projects with
            a link redirect; items without a link remain unclickable.
          </p>
        </div>

        <div className="relative h-[680px] w-full md:h-[760px]">
          <FlexCarousel
            items={WEBSITE_GALLERY}
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
            gap={12}
            squeeze={0.2}
            focusOnClick
            captions
            fit="natural"
            radius={0}
            lensWidth={0.74}
            lensHeight={1.18}
            tilt={62}
            roundness={1}
            bend={0.34}
            reach={0.38}
            curl="twist"
            dispersion={0.45}
            liquid={0}
            followCursor={false}
            autoplay={false}
            interval={4}
            captureWheel
            onChange={(idx) => {
              if (typeof idx === "number") setActiveIndex(idx);
            }}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-2 md:px-6">
          <p className="text-xs text-ink/70">
            Active: <span className="font-semibold text-ink">{currentItem.title}</span>
          </p>

          {currentItem.href ? (
            <a
              href={currentItem.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Visit {currentItem.title}
            </a>
          ) : (
            <span className="inline-flex cursor-default select-none items-center rounded-full border border-ink/15 px-4 py-2 text-xs font-medium text-ink/50">
              No External Link
            </span>
          )}
        </div>
      </div>
    </section>
  );
}