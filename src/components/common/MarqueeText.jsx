"use client";

import TextLoop from "./TextLoop";

const VARIANTS = {
  light: "bg-paper text-brand",
  red: "bg-brand text-white",
  dark: "bg-ink text-white",
  plain: "bg-transparent text-brand",
};

const TECH_STACK_LOOP =
  "Next.js ✦ MERN Stack ✦ React ✦ Node.js ✦ Express ✦ MongoDB ✦ GSAP ✦ Framer Motion ✦ Tailwind CSS ✦ JavaScript";

export default function MarqueeText({
  text = TECH_STACK_LOOP,
  speed = 90,
  direction = "forward",
  variant = "light",
  outlined = false,
  separator = "✦",
  pauseOnHover = true,
  ribbon = true,
  ribbonColor = "#5227FF",
  ribbonWidth = 86,
  className = "",
}) {
  return (
    <div className={`w-full overflow-hidden py-6 ${VARIANTS[variant]} ${className}`}>
      <TextLoop
        text={text}
        shape="wave"
        speed={speed}
        direction={direction}
        separator={separator}
        curviness={90}
        tilt={0}
        fontSize={46}
        fontWeight={800}
        letterSpacing={2}
        uppercase
        ribbon={ribbon}
        ribbonColor={ribbonColor}
        ribbonWidth={ribbonWidth}
        edgeFade={0}
        cross={false}
        crossAngle={16}
        draggable={false}
        scrollBoost={0}
        outline={outlined}
        pauseOnHover={pauseOnHover}
        outlineWidth={1.5}
      />
    </div>
  );
}