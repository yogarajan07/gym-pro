"use client";

import {
  User,
  Calendar,
  CreditCard,
  Dumbbell,
  Activity,
} from "lucide-react";

export default function Dashboard() {
  const cards = [
    {
      title: "Membership",
      value: "Active",
      icon: <CreditCard size={40} className="text-red-500" />,
    },
    {
      title: "Attendance",
      value: "22 Days",
      icon: <Calendar size={40} className="text-red-500" />,
    },
    {
      title: "Workout",
      value: "12 Plans",
      icon: <Dumbbell size={40} className="text-red-500" />,
    },
    {
      title: "BMI",
      value: "23.4",
      icon: <Activity size={40} className="text-red-500" />,
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">

      {/* Header */}
      <header className="border-b border-white/10 bg-zinc-900 p-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <h1 className="text-3xl font-black">
            Member <span className="text-red-500">Dashboard</span>
          </h1>

          <div className="flex items-center gap-3">
            <User className="text-red-500" />
            <span>John Doe</span>
          </div>

        </div>
      </header>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-white/10 bg-zinc-900 p-8 transition hover:border-red-500"
            >
              {card.icon}

              <h2 className="mt-6 text-xl font-bold">
                {card.title}
              </h2>

              <p className="mt-3 text-3xl font-black text-red-500">
                {card.value}
              </p>
            </div>
          ))}

        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-zinc-900 p-8">

          <h2 className="text-3xl font-bold">
            Welcome Back 👋
          </h2>

          <p className="mt-4 text-gray-400">
            Track your attendance, workout plans,
            memberships, and fitness progress from
            your personal dashboard.
          </p>

        </div>

      </section>

    </main>
  );
}