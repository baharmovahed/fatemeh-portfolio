"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "UI Systems",
    desc: "Design systems, reusable components and scalable interfaces",
  },
  {
    title: "Architecture",
    desc: "Frontend + backend architecture for real-world products",
  },
  {
    title: "Product Thinking",
    desc: "Turning business logic into clean user experiences",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="px-10 md:px-16 py-24 max-w-5xl mx-auto">

      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className="text-xs tracking-[0.3em] text-[#6B6B6B] uppercase mb-6"
      >
        About
      </motion.p>

      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl font-semibold leading-snug text-[#1C1C1C]"
      >
        I build{" "}
        <span className="text-[#2F6F4E]">scalable digital systems</span>{" "}
        where UI, backend, and product logic act as one cohesive structure.
      </motion.h2>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-[#6B6B6B] leading-relaxed max-w-3xl"
      >
        Full-stack engineer focused on building production-grade applications.
        I care about system design, user experience, and long-term maintainability
        rather than just shipping features.
      </motion.p>

      {/* CARDS */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">

        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.5,
              delay: i * 0.1,
              ease: "easeOut",
            }}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="
              p-6 rounded-2xl
              bg-[#FFF8ED]
              border border-[#E7E0D5]
              cursor-pointer
              transition-all
            "
          >
            <h3 className="text-sm font-semibold text-[#2F6F4E]">
              {card.title}
            </h3>

            <p className="text-xs text-[#6B6B6B] mt-3 leading-relaxed">
              {card.desc}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}