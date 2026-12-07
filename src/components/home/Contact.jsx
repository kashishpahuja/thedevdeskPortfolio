"use client";

import Lanyard from "./Lanyard";

export default function LanyardSection() {
  return (
    <section className="h-screen w-full overflow-hidden bg-black">
      <Lanyard
        frontImage="/images/kashish.webp"
        backImage="/card-back.png"
        strapImage="/band.png"
      />
    </section>
  );
}