"use client";

import {
  Users,
  UserCheck,
  Calendar,
  CreditCard,
  Dumbbell,
  BarChart3,
} from "lucide-react";

const stats = [
  {
    title: "Members",
    value: "512",
    icon: <Users size={40} className="text-red-500" />,
  },
  {
    title: "Trainers",
    value: "18",
    icon: <UserCheck size={40} className="text-red-500" />,
  },
  {
    title: "Classes",
    value: "46",
    icon: <Calendar size={40} className="text-red-500" />,
  },
  {
    title: "Revenue",
    value: "$18,500",
    icon: <CreditCard size={40} className="text-red-500" />,
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Header */}

      <header className="border-b border-white/10 bg-zinc-900">

        <div className="mx-auto flex max-w-7xl items-center justify-between p-6">

          <div className="flex items-center gap-3">
            <Dumbbell size={35} className="text-red-500" />
            <h1 className="text-3xl font-black">
              GYM<span className="text-red-500">PRO</span> Admin
            </h1>
          </div>

          <button className="rounded-xl bg-red-600 px-5 py-3 font-bold hover:bg-red-500">
            Logout
          </button>

        </div>

      </header>

      {/* Dashboard */}

      <section className="mx-auto max-w-7xl px-6 py-12">

        <h2 className="text-4xl font-black">
          Dashboard Overview
        </h2>

        <p className="mt-3 text-gray-400">
          Manage your gym from one place.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-zinc-900 p-8 transition hover:border-red-500"
            >
              {item.icon}

              <h3 className="mt-5 text-xl font-bold">
                {item.title}
              </h3>

              <p className="mt-2 text-4xl font-black text-red-500">
                {item.value}
              </p>

            </div>
          ))}

        </div>

        {/* Quick Actions */}

        <div className="mt-14 rounded-3xl border border-white/10 bg-zinc-900 p-8">

          <h3 className="mb-8 text-3xl font-bold">
            Quick Actions
          </h3>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <button className="rounded-xl bg-red-600 p-5 font-bold transition hover:bg-red-500">
              Add Member
            </button>

            <button className="rounded-xl bg-red-600 p-5 font-bold transition hover:bg-red-500">
              Add Trainer
            </button>

            <button className="rounded-xl bg-red-600 p-5 font-bold transition hover:bg-red-500">
              Add Class
            </button>

            <button className="rounded-xl bg-red-600 p-5 font-bold transition hover:bg-red-500">
              Membership Plans
            </button>

            <button className="rounded-xl bg-red-600 p-5 font-bold transition hover:bg-red-500">
              Payments
            </button>

            <button className="rounded-xl bg-red-600 p-5 font-bold transition hover:bg-red-500">
              Reports
            </button>

          </div>

        </div>

        {/* Analytics */}

        <div className="mt-14 rounded-3xl border border-white/10 bg-zinc-900 p-8">

          <div className="flex items-center gap-3">

            <BarChart3 className="text-red-500" />

            <h3 className="text-3xl font-bold">
              Analytics
            </h3>

          </div>

          <div className="mt-8 flex h-72 items-center justify-center rounded-2xl border border-dashed border-red-500 text-gray-400">
            Charts will be connected to MongoDB later.
          </div>

        </div>

      </section>

    </main>
  );
}