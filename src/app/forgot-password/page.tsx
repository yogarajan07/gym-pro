"use client";

import Link from "next/link";
import { Dumbbell, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900 p-10 shadow-2xl">

        <div className="flex justify-center">
          <Dumbbell size={60} className="text-red-500" />
        </div>

        <h1 className="mt-6 text-center text-4xl font-black text-white">
          Forgot Password
        </h1>

        <p className="mt-3 text-center text-gray-400">
          Enter your email and we'll send you a password reset link.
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
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-4 text-white outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-red-600 py-4 text-lg font-bold transition hover:bg-red-500"
          >
            Send Reset Link
          </button>

        </form>

        <div className="mt-8 text-center">
          <Link
            href="/login"
            className="text-red-500 hover:underline"
          >
            ← Back to Login
          </Link>
        </div>

      </div>
    </main>
  );
}