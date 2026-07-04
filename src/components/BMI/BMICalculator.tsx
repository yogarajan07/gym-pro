"use client";

import { useState } from "react";
import Reveal from "@/components/Animation/Reveal";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBMI] = useState<number | null>(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;

    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);

    if (h <= 0 || w <= 0) return;

    const result = w / (h * h);

    setBMI(result);

    if (result < 18.5) {
      setStatus("Underweight");
    } else if (result < 25) {
      setStatus("Normal Weight");
    } else if (result < 30) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  return (
    <Reveal>
      <section className="bg-black py-24 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-5xl font-bold">
            BMI <span className="text-red-500">CALCULATOR</span>
          </h2>

          <p className="mt-5 text-center text-gray-400">
            Calculate your Body Mass Index instantly.
          </p>

          <div className="mt-14 rounded-3xl border border-white/10 bg-zinc-900 p-10 shadow-xl">
            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="number"
                placeholder="Height (cm)"
                className="rounded-xl border border-white/10 bg-black p-4 outline-none transition focus:border-red-500"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />

              <input
                type="number"
                placeholder="Weight (kg)"
                className="rounded-xl border border-white/10 bg-black p-4 outline-none transition focus:border-red-500"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            <button
              onClick={calculateBMI}
              className="mt-8 w-full rounded-xl bg-red-600 py-4 text-lg font-bold transition hover:bg-red-500 hover:scale-[1.02]"
            >
              Calculate BMI
            </button>

            {bmi !== null && (
              <div className="mt-10 rounded-2xl border border-red-500/30 bg-black p-8 text-center">
                <h3 className="text-5xl font-black text-red-500">
                  {bmi.toFixed(1)}
                </h3>

                <p className="mt-4 text-2xl font-semibold">
                  {status}
                </p>

                <p className="mt-4 text-gray-400">
                  {status === "Underweight" &&
                    "You should increase your calorie intake and follow a strength training program."}

                  {status === "Normal Weight" &&
                    "Excellent! Maintain your healthy lifestyle with regular workouts."}

                  {status === "Overweight" &&
                    "Focus on cardio exercises and a balanced nutrition plan."}

                  {status === "Obese" &&
                    "Consult a fitness professional and begin with a structured workout and diet plan."}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Reveal>
  );
}