"use client";

const plans = [
  {
    name: "Basic",
    price: "$29",
    duration: "/month",
    features: [
      "Gym Access",
      "Locker Facility",
      "Free Wi-Fi",
      "1 Fitness Assessment",
    ],
  },
  {
    name: "Premium",
    price: "$59",
    duration: "/month",
    features: [
      "Everything in Basic",
      "Unlimited Group Classes",
      "Personal Trainer",
      "Nutrition Plan",
    ],
    featured: true,
  },
  {
    name: "Elite",
    price: "$99",
    duration: "/month",
    features: [
      "Everything in Premium",
      "24/7 Gym Access",
      "VIP Lounge",
      "Priority Booking",
    ],
  },
];

import Reveal from "@/components/Animation/Reveal";

export default function About() {
  return (
    <section id="membership" className="bg-zinc-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-5xl font-bold">
          MEMBERSHIP <span className="text-red-500">PLANS</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">
          Choose the membership that best suits your fitness journey.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-3 ${
                plan.featured
                  ? "border-red-500 bg-red-600/10"
                  : "border-white/10 bg-black/40"
              }`}
            >
              <h3 className="text-3xl font-bold">{plan.name}</h3>

              <div className="mt-6 flex items-end gap-1">
                <span className="text-5xl font-black text-red-500">
                  {plan.price}
                </span>

                <span className="text-gray-400">
                  {plan.duration}
                </span>
              </div>

              <ul className="mt-8 space-y-4 text-gray-300">
                {plan.features.map((feature) => (
                  <li key={feature}>✔ {feature}</li>
                ))}
              </ul>

              <button className="mt-10 w-full rounded-full bg-red-600 py-3 font-bold transition hover:bg-red-500">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}