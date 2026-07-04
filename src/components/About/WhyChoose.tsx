import { Dumbbell, HeartPulse, Users, Trophy } from "lucide-react";

const features = [
  {
    icon: <Dumbbell size={40} />,
    title: "Modern Equipment",
    description: "Latest cardio and strength machines for every workout.",
  },
  {
    icon: <HeartPulse size={40} />,
    title: "Personal Training",
    description: "Certified trainers to help you reach your fitness goals.",
  },
  {
    icon: <Users size={40} />,
    title: "Group Classes",
    description: "Yoga, HIIT, Zumba, Functional Training and more.",
  },
  {
    icon: <Trophy size={40} />,
    title: "Pro Results",
    description: "Track your progress with personalized programs.",
  },
];

import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold">
          WHY <span className="text-red-500">CHOOSE US?</span>
        </h2>

        <p className="mx-auto mb-16 max-w-2xl text-center text-gray-400">
          Experience world-class fitness with expert trainers, premium
          facilities, and a motivating environment.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-zinc-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-red-500"
            >
              <div className="mb-6 text-red-500">{item.icon}</div>

              <h3 className="mb-3 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}