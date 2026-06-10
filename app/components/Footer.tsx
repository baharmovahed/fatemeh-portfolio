"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Footer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!email) {
      setError("Please enter your email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!name) {
      setError("Please enter your name.");
      return;
    }

    if (!message) {
      setError("Please enter a message.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error ?? "Failed to send message. Please try again.");
        return;
      }

      setForm({ name: "", email: "", message: "" });
      alert("Message sent successfully.");
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="px-10 md:px-16 py-24 max-w-6xl mx-auto border-t border-[#E7E0D5]">

      {/* ================= HEADER ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1C1C]">
          Let’s build something meaningful
        </h2>

        <p className="text-sm text-[#6B6B6B] mt-3">
          Full-stack engineer focused on scalable systems & clean UX.
        </p>
      </motion.div>

      {/* ================= GRID ================= */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* ================= CONTACT INFO ================= */}
        <div className="space-y-6">

          <div>
            <p className="text-xs text-[#9A9A9A] uppercase">Contact</p>
            <p className="text-sm text-[#1C1C1C] mt-2">
              fatemehmovahed1378@gmail.com
            </p>
          </div>

          <div>
            <p className="text-xs text-[#9A9A9A] uppercase">Social</p>

            <div className="flex flex-col gap-2 mt-2 text-sm">
              <a
                href="https://www.linkedin.com/in/fatemeh-movahed"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2F6F4E] transition"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/baharmovahed"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2F6F4E] transition"
              >
                GitHub
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs text-[#9A9A9A] uppercase">Resume</p>
            <a
              href="/Fatemeh_Movahed_Resume.pdf"
              download="Fatemeh-Movahed-Resume.pdf"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2 text-sm font-medium border border-[#2F6F4E] text-[#2F6F4E] rounded-lg hover:bg-[#2F6F4E] hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 1 0-1.09-1.03l-2.955 3.129V2.75Z" />
                <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
              </svg>
              Download Resume
            </a>
          </div>

          <div>
            <p className="text-xs text-[#9A9A9A] uppercase">Location</p>
            <p className="text-sm text-[#1C1C1C] mt-2">
              Tehran, Iran
            </p>
          </div>

        </div>

        {/* ================= FORM ================= */}
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>

          <input
            name="name"
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-[#E7E0D5]"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-[#E7E0D5]"
          />

          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-[#E7E0D5] h-32"
          />

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-[#2F6F4E] text-white hover:opacity-90 transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>

      {/* ================= FOOTER NOTE ================= */}
      <div className="mt-16 text-center text-xs text-[#9A9A9A]">
        © {new Date().getFullYear()} — Built with Next.js
      </div>

    </footer>
  );
}