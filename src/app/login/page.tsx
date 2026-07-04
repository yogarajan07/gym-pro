"use client";

import Link from "next/link";
import { Dumbbell, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900 p-10 shadow-2xl">

        <div className="flex justify-center">
          <Dumbbell size={60} className="text-red-500" />
        </div>

        <h1 className="mt-6 text-center text-4xl font-black text-white">
          Welcome Back
        </h1>

        <p className="mt-3 text-center text-gray-400">
          Login to your Gym Pro account
        </p>

        <form className="mt-10 space-y-5">

          <div className="relative">

            <Mail
              className="absolute left-4 top-4 text-gray-500"
              size={20}
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-4 outline-none focus:border-red-500"
            />

          </div>

          <div className="relative">

            <Lock
              className="absolute left-4 top-4 text-gray-500"
              size={20}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-4 outline-none focus:border-red-500"
            />

          </div>

          <button className="w-full rounded-xl bg-red-600 py-4 text-lg font-bold transition hover:bg-red-500">
            Login
          </button>

        </form>

        <div className="mt-8 text-center">

          <Link
            href="/forgot-password"
            className="text-red-500 hover:underline"
          >
            Forgot Password?
          </Link>

        </div>

        <div className="mt-6 text-center text-gray-400">

          Don't have an account?

          <Link
            href="/register"
            className="ml-2 text-red-500 hover:underline"
          >
            Register
          </Link>

        </div>

      </div>

    </main>
  );
}