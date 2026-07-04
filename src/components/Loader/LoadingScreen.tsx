"use client";

import { useEffect, useState } from "react";
import { Dumbbell } from "lucide-react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white">
      <Dumbbell className="mb-6 text-red-500" size={64} />

      <h1 className="text-4xl font-black">
        GYM<span className="text-red-500">PRO</span>
      </h1>

      <div className="mt-10 h-2 w-64 overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full bg-red-600 transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-4 text-lg font-semibold text-gray-300">
        {progress}%
      </p>
    </div>
  );
}