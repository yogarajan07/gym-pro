"use client";

import Image from "next/image";

const images = [
  "/images/gallery/gallery1.jpg",
  "/images/gallery/gallery2.jpg",
  "/images/gallery/gallery3.jpg",
  "/images/gallery/gallery4.jpg",
  "/images/gallery/gallery5.jpg",
  "/images/gallery/gallery6.jpg",
];

import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <section id="gallery" className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-5xl font-bold">
          GYM <span className="text-red-500">GALLERY</span>
        </h2>

        <p className="mt-4 text-center text-gray-400">
          Explore our premium workout environment and community.
        </p>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl"
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                width={600}
                height={400}
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition duration-300 group-hover:opacity-100">
                <h3 className="text-2xl font-bold text-white">
                  Premium Gym
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}