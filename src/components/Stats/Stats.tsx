"use client";

const stats = [
  {
    number: "1500+",
    title: "Happy Members",
  },
  {
    number: "40+",
    title: "Certified Trainers",
  },
  {
    number: "15+",
    title: "Years Experience",
  },
  {
    number: "98%",
    title: "Success Rate",
  },
];

import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <section className="bg-zinc-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 text-center md:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-black p-10 transition hover:border-red-500"
            >
              <h2 className="text-5xl font-black text-red-500">
                {item.number}
              </h2>

              <p className="mt-4 text-lg text-gray-300">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}