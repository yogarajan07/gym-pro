"use client";

import { useState } from "react";
import Reveal from "@/components/Animation/Reveal";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Message sent successfully!");

        setForm({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <Reveal>
      <section id="contact" className="bg-zinc-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <h2 className="text-center text-5xl font-bold">
            CONTACT <span className="text-red-500">US</span>
          </h2>

          <p className="mt-4 text-center text-gray-400">
            Have questions? We'd love to hear from you.
          </p>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">

            {/* Contact Form */}

            <div className="rounded-3xl border border-white/10 bg-black/60 p-8 backdrop-blur-lg">

              <h3 className="mb-6 text-3xl font-bold">
                Send a Message
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 p-4 outline-none focus:border-red-500"
                />

                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 p-4 outline-none focus:border-red-500"
                />

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  type="text"
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 p-4 outline-none focus:border-red-500"
                />

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 p-4 outline-none focus:border-red-500"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-red-600 py-4 text-lg font-bold transition hover:bg-red-500 disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>

              </form>

            </div>

            {/* Contact Details */}

            <div className="space-y-8">

              <div className="rounded-3xl border border-white/10 bg-black/60 p-8 backdrop-blur-lg">

                <h3 className="mb-8 text-3xl font-bold">
                  Contact Information
                </h3>

                <div className="space-y-6">

                  <div className="flex items-center gap-4">
                    <Phone className="text-red-500" />
                    <span>+94 77 123 4567</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <Mail className="text-red-500" />
                    <span>info@gympro.com</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <MapPin className="text-red-500" />
                    <span>123 Fitness Street, Colombo, Sri Lanka</span>
                  </div>

                </div>

                <div className="mt-10 flex gap-5">

                  <a href="#" className="rounded-full bg-red-600 p-3 hover:bg-red-500">
                    <FaFacebookF size={22} />
                  </a>

                  <a href="#" className="rounded-full bg-red-600 p-3 hover:bg-red-500">
                    <FaInstagram size={22} />
                  </a>

                  <a href="#" className="rounded-full bg-red-600 p-3 hover:bg-red-500">
                    <FaYoutube size={22} />
                  </a>

                </div>

              </div>

              <div className="overflow-hidden rounded-3xl border border-white/10">

                <iframe
                  title="Gym Location"
                  src="https://www.google.com/maps?q=Colombo,Sri%20Lanka&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  loading="lazy"
                />

              </div>

            </div>

          </div>

        </div>
      </section>
    </Reveal>
  );
}