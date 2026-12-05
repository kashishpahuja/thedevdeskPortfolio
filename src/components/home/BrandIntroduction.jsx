"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import { FiArrowUpRight, FiArrowLeft, FiArrowRight } from "react-icons/fi";

import "swiper/css";

const capabilities = [
  {
    slug: "business-websites",
    title: "Business Websites",
    pillar: "Next.js & Custom UI/UX",
    blurb: "Landing pages and corporate sites built in Next.js with custom UI and smooth motion.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
  },
  {
    slug: "ecommerce-platforms",
    title: "E-Commerce Platforms",
    pillar: "Storefronts & Checkout",
    blurb: "Custom storefronts with catalogs, cart workflows, and payment gateway integration.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&q=85",
  },
  {
    slug: "saas-applications",
    title: "SaaS Applications",
    pillar: "MERN & Scalable Web",
    blurb: "Multi-view web apps built with Next.js and Node.js for speed and clean state.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1100&q=85",
  },
  {
    slug: "admin-panels-cms",
    title: "Admin Panels & CMS",
    pillar: "Content & Operations",
    blurb: "Role-based portals to manage pages, inventory, media, and records effortlessly.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85",
  },
  {
    slug: "crm-management-systems",
    title: "CRM & Management Systems",
    pillar: "Workflows & Data",
    blurb: "Operational dashboards, lead tracking, and MongoDB workflows for daily teams.",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1100&q=85",
  },
  {
    slug: "booking-systems",
    title: "Booking Systems",
    pillar: "Scheduling & Flows",
    blurb: "Streamlined appointment, inquiry, and event registration experiences.",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1100&q=85",
  },
  {
    slug: "education-platforms",
    title: "Education Platforms",
    pillar: "Courses & Portals",
    blurb: "Course showcases, learning portals, and structured student inquiry flows.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1100&q=85",
  },
  {
    slug: "api-backend-development",
    title: "API & Backend Development",
    pillar: "Node.js, Express & MongoDB",
    blurb: "REST APIs, authentication, and database architecture powering modern frontends.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1100&q=85",
  },
];

export default function ServicesShowcase() {
  const swiperRef = useRef(null);
  const resumeTimer = useRef(null);

  const handleInteraction = useCallback(() => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    swiper.autoplay.stop();

    clearTimeout(resumeTimer.current);

    resumeTimer.current = setTimeout(() => {
      if (swiperRef.current && !swiperRef.current.destroyed) {
        swiperRef.current.autoplay.start();
      }
    }, 3000);
  }, []);

  useEffect(() => {
    return () => clearTimeout(resumeTimer.current);
  }, []);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F9F8F6] py-20 md:py-28"
    >
      <div className="mx-4 overflow-hidden md:mx-12 lg:mx-24 xl:mx-40 2xl:mx-52">
        {/* TOP HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-4xl">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A92D27]">
              KASHISH PAHUJA · WEBSITE UI/UX &amp; FULL-STACK
            </p>

            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.045em] text-[#24211F]">
              Custom interfaces and web systems.
              <span className="text-[#A92D27]"> Built end to end.</span>
            </h2>

            <p className="mt-3 max-w-2xl text-[12px] leading-6 text-[#77716C] md:text-[13px]">
              From single-page websites, landing pages, and animated UI to
              Next.js frontends, Node.js backends, and admin portals—engineered
              for clarity, speed, and maintainable growth.
            </p>
          </div>

          <Link
            href="#contact"
            className="group flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#A92D27] py-2 pl-5 pr-2 text-[11px] font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#211D1B]"
          >
            Start a Project
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#A92D27] transition-transform duration-300 group-hover:rotate-45">
              <FiArrowUpRight size={17} />
            </span>
          </Link>
        </div>

        {/* SMALL CATEGORY LABEL */}
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-medium text-[#36312D]">
            Core Capabilities
          </span>

          <span className="text-[10px] text-[#96908A]">
            01 — {String(capabilities.length).padStart(2, "0")}
          </span>
        </div>

        {/* CAPABILITIES SWIPER */}
        <Swiper
          modules={[Autoplay, A11y]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onTouchStart={handleInteraction}
          slidesPerView={1.12}
          spaceBetween={14}
          speed={850}
          loop={true}
          watchOverflow={true}
          grabCursor={true}
          slidesPerGroup={1}
          autoplay={{
            delay: 3500,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            480: {
              slidesPerView: 1.6,
              spaceBetween: 18,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1400: {
              slidesPerView: 3,
              spaceBetween: 28,
            },
          }}
          className="services-swiper !overflow-visible"
        >
          {capabilities.map((item, index) => (
            <SwiperSlide key={item.slug} className="h-auto">
              <article className="group h-full">
                {/* IMAGE CARD */}
                <Link
                  href="#contact"
                  className="relative block aspect-[4/4.7] overflow-hidden rounded-[12px] bg-[#E9E5E0]"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.pillar}`}
                    loading={index < 3 ? "eager" : "lazy"}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                  {/* TOP LEFT PILLAR TAG */}
                  <div className="absolute left-0 top-0 z-10 rounded-br-[12px] bg-[#F9F8F6] pb-2 pr-3">
                    <span className="inline-flex items-center bg-white px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#77716C]">
                      {item.pillar}
                    </span>
                  </div>

                  {/* BOTTOM RIGHT INQUIRE CORNER */}
                  <div className="absolute bottom-0 right-0 z-10 rounded-tl-[16px] bg-[#F9F8F6] pb-0 pl-3 pt-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[9px] font-semibold text-[#292522] transition-all duration-300 group-hover:bg-[#A92D27] group-hover:text-white">
                      Inquire
                      <FiArrowUpRight size={13} />
                    </span>
                  </div>
                </Link>

                {/* HIGHLIGHTED TITLE & CONCISE DESCRIPTION */}
                <div className="px-1 pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-[#24211F] transition-colors duration-300 group-hover:text-[#A92D27] md:text-xl">
                      <Link href="#contact">{item.title}</Link>
                    </h3>

                    <span className="shrink-0 text-[10px] font-medium text-[#A09A94]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#77716C]">
                    {item.blurb}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* BOTTOM CONTROLS */}
        <div className="mt-8 flex items-center justify-between border-t border-[#E5E0DA] pt-5">
          <p className="text-[10px] tracking-wide text-[#827B74]">
            Next.js · React · Node.js · Express · MongoDB · Custom UI/UX &amp; Motion
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous capabilities"
              onClick={() => {
                handleInteraction();
                swiperRef.current?.slidePrev();
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DAD4CE] text-[#34302C] transition-all hover:border-[#A92D27] hover:bg-[#A92D27] hover:text-white"
            >
              <FiArrowLeft size={15} />
            </button>

            <button
              type="button"
              aria-label="Next capabilities"
              onClick={() => {
                handleInteraction();
                swiperRef.current?.slideNext();
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DAD4CE] text-[#34302C] transition-all hover:border-[#A92D27] hover:bg-[#A92D27] hover:text-white"
            >
              <FiArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}