"use client";

import {
  Dumbbell,
  Bike,
  ShowerHead,
  Wifi,
  Car,
  Lock,
} from "lucide-react";

const facilities = [
  {
    icon: <Dumbbell size={40} />,
    title: "Modern Equipment",
    desc: "Latest imported strength and cardio machines.",
  },
  {
    icon: <Bike size={40} />,
    title: "Cardio Zone",
    desc: "Dedicated cardio area with premium treadmills and bikes.",
  },
  {
    icon: <ShowerHead size={40} />,
    title: "Locker & Shower",
    desc: "Clean changing rooms with hot showers.",
  },
  {
    icon: <Wifi size={40} />,
    title: "Free Wi-Fi",
    desc: "High-speed internet throughout the gym.",
  },
  {
    icon: <Car size={40} />,
    title: "Free Parking",
    desc: "Large parking space for all members.",
  },
  {
    icon: <Lock size={40} />,
    title: "Secure Lockers",
    desc: "Digital lockers to keep your belongings safe.",
  },
];
import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <section className="bg-zinc-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-5xl font-bold">
          OUR <span className="text-red-500">FACILITIES</span>
        </h2>

        <p className="mt-5 text-center text-gray-400 max-w-2xl mx-auto">
          Enjoy a premium fitness environment equipped with everything
          you need to achieve your goals.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-black p-8 transition duration-300 hover:-translate-y-2 hover:border-red-500"
            >
              <div className="text-red-500 mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}