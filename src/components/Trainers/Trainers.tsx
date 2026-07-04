import Image from "next/image";

const trainers = [
  {
    name: "John Carter",
    role: "Strength Coach",
    experience: "8 Years",
    image: "/images/trainers/trainer1.jpg",
  },
  {
    name: "Sophia Lee",
    role: "Yoga Instructor",
    experience: "6 Years",
    image: "/images/trainers/trainer2.jpg",
  },
  {
    name: "David Wilson",
    role: "CrossFit Coach",
    experience: "10 Years",
    image: "/images/trainers/trainer3.jpg",
  },
  {
    name: "Emma Brown",
    role: "Nutrition Expert",
    experience: "7 Years",
    image: "/images/trainers/trainer4.jpg",
  },
];

import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <section id="trainers" className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-5xl font-bold">
          MEET OUR <span className="text-red-500">TRAINERS</span>
        </h2>

        <p className="mt-4 text-center text-gray-400">
          Learn from certified professionals dedicated to your fitness journey.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition hover:-translate-y-2 hover:border-red-500"
            >
              <div className="relative h-80">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {trainer.name}
                </h3>

                <p className="mt-2 text-red-500">
                  {trainer.role}
                </p>

                <p className="mt-3 text-gray-400">
                  Experience: {trainer.experience}
                </p>

                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}