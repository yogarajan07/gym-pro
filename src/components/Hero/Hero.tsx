"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
    })
      .from(
        textRef.current,
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.5"
      )
      .from(
        buttonsRef.current,
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.4"
      );
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background */}
      <Image
        src="/images/hero.jpg"
        alt="Gym Hero"
        fill
        priority
        className="object-cover brightness-125"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1
          ref={titleRef}
          className="text-6xl font-black text-white md:text-8xl"
        >
          PUSH
          <br />
          YOUR <span className="text-red-500">LIMITS</span>
        </h1>

        <p
          ref={textRef}
          className="mt-8 max-w-2xl text-xl text-gray-300"
        >
          Premium fitness experience with world-class trainers,
          modern equipment and personalized programs.
        </p>

        <div
  ref={buttonsRef}
  className="mt-10 flex flex-wrap justify-center gap-6"
>
  <a
    href="#membership"
    className="rounded-full bg-red-600 px-8 py-4 font-bold transition duration-300 hover:scale-105 hover:bg-red-500"
  >
    Join Today
  </a>

  <a
    href="#gallery"
    className="rounded-full border border-white px-8 py-4 font-bold text-white transition duration-300 hover:scale-105 hover:bg-white hover:text-black"
  >
    Explore
  </a>
</div>
      </div>
    </section>
  );
}