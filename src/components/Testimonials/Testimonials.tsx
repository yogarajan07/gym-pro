"use client";

import Image from "next/image";

const testimonials = [
  {
    name: "Michael Johnson",
    image: "/images/trainers/trainer1.jpg",
    rating: 5,
    review:
      "Joining Gym Pro completely changed my lifestyle. The trainers are amazing and the facilities are top-notch!",
  },
  {
    name: "Sophia Williams",
    image: "/images/trainers/trainer2.jpg",
    rating: 5,
    review:
      "The group classes are energetic and fun. I lost 12 kg in just 5 months!",
  },
  {
    name: "David Smith",
    image: "/images/trainers/trainer3.jpg",
    rating: 5,
    review:
      "Highly recommend Gym Pro. Excellent equipment and a very motivating environment.",
  },
];

import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <section className="bg-zinc-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-5xl font-bold">
          SUCCESS <span className="text-red-500">STORIES</span>
        </h2>

        <p className="mt-4 text-center text-gray-400">
          Hear what our members have to say about their fitness journey.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-black p-8 transition hover:-translate-y-2 hover:border-red-500"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={70}
                  height={70}
                  className="rounded-full object-cover"
                />

                <div>
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-yellow-400">
                    {"★★★★★"}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-gray-300 leading-7">
                "{item.review}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
