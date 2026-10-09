"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Move3 from "../../../public/images/move3.jpg";

const SLIDES = [
  {
    title: "Our Mission",
    description:
      "Our mission is to bridge the gap between users and moving companies, ensuring a seamless and efficient relocation experience. We strive to provide the best options tailored to your needs, making your move as stress-free as possible.",
  },
  {
    title: "Our Vision",
    description:
      "To become the UK's most trusted moving marketplace, where every relocation—home, office, or storage—is handled by a verified partner at a fair, transparent price.",
  },
];

export function OurMission() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  return (
    <section className="bg-white px-6 py-16 lg:px-10">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl">
        <Image src={Move3} alt="" fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
        <div
          className="relative flex h-[26rem] flex-col justify-end p-8 sm:p-12"
          style={{
            backgroundImage:
              "linear-gradient(0deg, rgba(5,8,20,0.85) 0%, rgba(5,8,20,0.55) 40%, rgba(5,8,20,0.15) 75%, rgba(5,8,20,0) 100%)",
          }}
        >
          <div className="max-w-lg text-white">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{slide.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{slide.description}</p>
          </div>

          <div className="mt-4 flex items-center gap-3 self-end sm:absolute sm:bottom-8 sm:right-8 sm:mt-0">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="Previous"
              className="flex size-10 items-center justify-center rounded-full bg-white text-navy-900 transition-colors hover:bg-white/90"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
              aria-label="Next"
              className="flex size-10 items-center justify-center rounded-full bg-white text-navy-900 transition-colors hover:bg-white/90"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
