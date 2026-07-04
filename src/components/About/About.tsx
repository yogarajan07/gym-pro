"use client";

import Image from "next/image";
import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <Reveal>
      <section
        id="about"
        className="overflow-hidden bg-zinc-950 py-24 text-white"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Left Side */}
            <div>
              <span className="font-semibold uppercase tracking-widest text-red-500">
                About Us
              </span>

              <h2 className="mt-3 text-5xl font-black leading-tight md:text-6xl">
                WHY CHOOSE <span className="text-red-500">GYM PRO?</span>
              </h2>

              <p className="mt-8 text-lg leading-9 text-gray-400">
                At Gym Pro, we help you transform your body and lifestyle with
                professional trainers, modern equipment, customized workout
                programs, and expert nutrition guidance. Whether you're a
                beginner or an athlete, we're here to help you achieve your
                fitness goals.
              </p>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-2 gap-6">
                {[
                  ["10+", "Years Experience"],
                  ["5000+", "Happy Members"],
                  ["40+", "Certified Trainers"],
                  ["24/7", "Open Access"],
                ].map(([number, text]) => (
                  <div
                    key={text}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition duration-300 hover:border-red-500 hover:bg-red-500/10"
                  >
                    <h3 className="text-5xl font-black text-red-500">
                      {number}
                    </h3>
                    <p className="mt-2 text-gray-300">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative h-[550px] w-full max-w-md overflow-hidden rounded-3xl shadow-2xl">

                <Image
                  src="/images/about/about.jpg"
                  alt="Gym Pro"
                  fill
                  className="object-cover transition duration-700 hover:scale-110"
                  sizes="(max-width:768px)100vw,420px"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Bottom Card */}
                <div className="absolute bottom-6 left-6 rounded-xl bg-black/60 px-6 py-4 backdrop-blur-md">
                  <h3 className="text-3xl font-bold text-red-500">
                    Since 2015
                  </h3>
                  <p className="mt-2 text-sm text-gray-300">
                    Building stronger bodies and healthier lives.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </Reveal>
  );
}