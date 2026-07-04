"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Dumbbell,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
} from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-zinc-900 p-10 shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center">
          <Dumbbell size={60} className="text-red-500" />
        </div>

        <h1 className="mt-6 text-center text-4xl font-black text-white">
          Join <span className="text-red-500">GYM PRO</span>
        </h1>

        <p className="mt-2 text-center text-gray-400">
          Create your fitness account
        </p>

        <form className="mt-10 space-y-5">

          {/* Full Name */}
          <div className="relative">
            <User
              size={20}
              className="absolute left-4 top-4 text-gray-500"
            />

            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-4 text-white outline-none focus:border-red-500"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail
              size={20}
              className="absolute left-4 top-4 text-gray-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-4 text-white outline-none focus:border-red-500"
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <Phone
              size={20}
              className="absolute left-4 top-4 text-gray-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-4 text-white outline-none focus:border-red-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock
              size={20}
              className="absolute left-4 top-4 text-gray-500"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-12 text-white outline-none focus:border-red-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Lock
              size={20}
              className="absolute left-4 top-4 text-gray-500"
            />

            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              className="w-full rounded-xl border border-white/10 bg-black py-4 pl-12 pr-12 text-white outline-none focus:border-red-500"
            />

            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-4 top-4 text-gray-400"
            >
              {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Register Button */}
          <button
            className="w-full rounded-xl bg-red-600 py-4 text-lg font-bold transition hover:bg-red-500"
          >
            Create Account
          </button>

        </form>

        <div className="mt-8 text-center text-gray-400">
          Already have an account?

          <Link
            href="/login"
            className="ml-2 text-red-500 hover:underline"
          >
            Login
          </Link>
        </div>

      </div>
    </main>
  );
}