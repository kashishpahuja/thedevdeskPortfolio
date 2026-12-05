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
    src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=85",
    alt: "Manjit4Caledon Portfolio Website",
    title: "Manjit4Caledon Portfolio Website",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    alt: "Brass Utensils Platform",
    title: "Brass Utensils Platform",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85",
    alt: "Dr. Aulakh Foods Ecom Platform",
    href: "https://draulakhfoods.com",
    title: "Dr. Aulakh Foods Ecom Platform",
    subtitle: "Visit live site",
  },
  {
    src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85",
    alt: "Digimagnifiko UI/UX Presentation",
    title: "Digimagnifiko UI/UX Presentation",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85",
    alt: "SR Platform Design",
    title: "SR Platform Design",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1400&q=85",
    alt: "Digital Paaji Showcase",
    href: "https://portfolio.digitalpaaji.com/projects/website-ui-ux",
    title: "Digital Paaji Showcase",
    subtitle: "Visit live site",
  },
  {
    src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=85",
    alt: "Begum Brand Experience",
    title: "Begum Brand Experience",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
    alt: "DPA Platform Flow",
    title: "DPA Platform Flow",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    alt: "RP Real Estate Portal",
    title: "RP Real Estate Portal",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    alt: "Fleet Management Dashboard",
    title: "Fleet Management Dashboard",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=85",
    alt: "SMS System Architecture",
    title: "SMS System Architecture",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85",
    alt: "Prodsol Web Experience",
    title: "Prodsol Web Experience",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    alt: "Corporate Web Portal",
    title: "Corporate Web Portal",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=85",
    alt: "Hammer Security Platform",
    title: "Hammer Security Platform",
    subtitle: "Preview only",
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    alt: "K-Suite Experience",
    title: "K-Suite Experience",
    subtitle: "Preview only",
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

        <div className="relative h-[560px] w-full">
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