"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.12, ease: "easeOut" },
  }),
};

export default function Hero() {
  const [gradientPos, setGradientPos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGradientPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const scrollDown = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full h-[85vh] overflow-hidden">

      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <img
          src="/banner.jpg"
          className="w-full h-full object-cover object-center"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F1E7]/90 via-[#F6F1E7]/60 to-transparent" />
      </motion.div>

      <div className="relative z-10 h-full flex items-center px-12">

        <div className="max-w-2xl">

          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-xs tracking-[0.3em] text-[#6B6B6B] mb-4"
          >
            FATEMEH MOVAHED
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-6xl font-bold leading-tight text-[#1C1C1C]"
          >
            Building{" "}
            <span
              className="relative inline-block cursor-default"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onMouseMove={handleMouseMove}
            >
              <span
                style={
                  isHovering
                    ? {
                        backgroundImage:
                          "linear-gradient(135deg, #2F6F4E, #A3C9A8, #2F6F4E)",
                        backgroundSize: "250% 250%",
                        backgroundPosition: `${gradientPos.x}% ${gradientPos.y}%`,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }
                    : { color: "#2F6F4E" }
                }
              >
                scalable UI systems
              </span>
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 text-[#6B6B6B] text-lg"
          >
            Full-stack engineer focused on crafting product-grade interfaces,
            scalable architecture, and meaningful user experiences.
          </motion.p>

        </div>

      </div>

      <motion.button
        type="button"
        onClick={scrollDown}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#6B6B6B] hover:text-[#2F6F4E] transition-colors"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Explore</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-xl leading-none"
        >
          ↓
        </motion.span>
      </motion.button>

    </section>
  );
}