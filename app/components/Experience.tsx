"use client";

import { motion } from "framer-motion";

const experience = [
  {
    title: "Full-Stack Developer — Taha",
    date: "2024 – 2026",
    desc: "Built a modular ERP platform with scalable architecture using Next.js, NestJS and PostgreSQL.",
  },
  {
    title: "Freelance Full-Stack Developer",
    date: "2023 – 2024",
    desc: "Developed AI-powered dashboards and data-driven web applications.",
  },
  {
    title: "Flutter Developer",
    date: "2022 – 2023",
    desc: "Built cross-platform mobile apps for logistics and fintech systems.",
  },
  {
    title: "IoT Software Engineer",
    date: "2020 – 2021",
    desc: "Developed backend systems for IoT agriculture platforms using Python and Go.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Experience() {
  return (
    <section id="experience" className="px-10 md:px-16 py-24 max-w-5xl mx-auto">

      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className="text-xs tracking-[0.3em] text-[#6B6B6B] uppercase mb-6"
      >
        Experience
      </motion.p>

      {/* TIMELINE */}
      <div className="space-y-10">

        {experience.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="relative pl-6 border-l border-[#E7E0D5]"
          >

            {/* DOT */}
            <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full bg-[#2F6F4E]" />

            <h3 className="text-sm font-semibold text-[#1C1C1C]">
              {e.title}
            </h3>

            <p className="text-xs text-[#6B6B6B] mt-1">
              {e.date}
            </p>

            <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed">
              {e.desc}
            </p>

          </motion.div>
        ))}

      </div>
    </section>
  );
}