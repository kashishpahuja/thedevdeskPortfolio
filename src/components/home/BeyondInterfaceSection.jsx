"use client";

import FluidGlass from "./FluidGlass";

const GLASS_MEDIA_SRC =
"https://images.unsplash.com/photo-1642355008521-236f1d29d0a8?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
export default function BeyondInterface() {
  return (
    <section
      id="beyond-interface"
      className="bg-paper px-4 py-20 text-ink sm:px-6 md:px-10 md:py-28"
      aria-label="Beyond The Interface"
    >"
      <div className="mx-auto">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand">
            BEYOND THE INTERFACE
          </p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,4.5rem)] font-extrabold leading-[1.04] tracking-tight text-ink">
            Not Just Websites. Experiences.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/75 sm:text-base">
            I love experimenting with interactions, animations, and creative
            technologies to make the web feel more alive. From playful
            micro-interactions to immersive digital experiences, I turn
            ordinary interfaces into something people enjoy exploring.
          </p>
        </div>

    <div className="relative h-[600px] w-full overflow-hidden rounded-[1.75rem] bg-black">
        <FluidGlass
  text="Look closer."
  fontSize={160}
  textColor="#ffffff"
  src={GLASS_MEDIA_SRC}
  shape="torus"
  size={260}
  refraction={1}
  dispersion={0.35}
  interaction="follow"
  frost={0}
  color="#ffffff"
  tint={0}
  reflection={1}
  shadow={0.5}
  elevation={0.4}
  smoothness={0.5}
  wobble={0.5}
  spin={0.3}
  idle
  morphOnClick
  intro
/>
          </div>
      </div>
    </section>
  );
}