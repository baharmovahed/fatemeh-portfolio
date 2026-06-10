"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

/* =========================
   DATA
========================= */

const projects = [
  {
    title: "ERP Platform",
    role: "Full-stack System Architect",
    desc: "A modular ERP system for internal operations with configurable workflows and scalable architecture.",
    tags: ["Next.js", "NestJS", "PostgreSQL"],
    isTaha: true,
  },
  {
    title: "Speech-to-Text Admin Panel",
    role: "Frontend Engineer",
    desc: "AI-powered dashboard for managing transcription workflows and system operations.",
    tags: ["Next.js", "Prisma", "AI APIs"],
  },
  {
    title: "Warehouse Mobile App",
    role: "Flutter Developer",
    desc: "Cross-platform warehouse management system with real-time tracking and logistics control.",
    tags: ["Flutter", "BLoC", "REST API"],
  },
];

/* =========================
   MAIN COMPONENT
========================= */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Projects() {
  return (
    <section id="projects" className="px-10 md:px-16 py-24 max-w-6xl mx-auto">

      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className="text-xs tracking-[0.3em] text-[#6B6B6B] uppercase mb-12"
      >
        Selected Work
      </motion.p>

      <div className="space-y-14">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`
              rounded-2xl border p-6 transition-all
              ${p.isTaha
                ? "bg-[#FFF8ED] border-[#2F6F4E]"
                : "bg-[#FFF8ED] border-[#E7E0D5]"
              }
            `}
          >

            {p.isTaha && <TahaSlider />}

            <div className={p.isTaha ? "mt-4" : ""}>

              <h3 className="text-lg font-semibold text-[#1C1C1C]">
                {p.title}
              </h3>

              <p className="text-xs text-[#2F6F4E] mt-1">
                {p.role}
              </p>

              <p className="text-sm text-[#6B6B6B] mt-3 leading-relaxed max-w-2xl">
                {p.desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-full border border-[#E7E0D5]"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}

/* =========================
   TAHA SLIDER + LIGHTBOX
========================= */

function TahaSlider() {
  const images = [
    {
      src: "/projects/1.png",
      desc: "Document Management Interface (Dark Mode)",
    },
    {
      src: "/projects/2.png",
      desc: "Production Line Management Module (Dark Mode)",
    },
    {
      src: "/projects/3.png",
      desc: "Production Line Management Module (Light Mode)",
    },
    {
      src: "/projects/4.png",
      desc: "Document Management Interface (Light Mode)",
    },
    {
      src: "/projects/5.png",
      desc: "ERP Standard List View – Payment Documents",
    },
    {
      src: "/projects/6.png",
      desc: "Reusable ERP Workflow Inbox Architecture – Procurement",
    },
    {
      src: "/projects/7.png",
      desc: "Procurement Tickets & Chat – ERP Communication System",
    },
    {
      src: "/projects/8.png",
      desc: "ERP Excel Import Pattern – BOM & Routing Data",
    },
  ];
  
  const [[index, direction], setIndex] = useState([0, 0]);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const pageCount = Math.ceil(images.length / 2);
  const page = Math.floor(index / 2) % pageCount;

  const paginate = (dir: number) => {
    setIndex(([prev]) => {
      const currentPage = Math.floor(prev / 2);
      const nextPage = (currentPage + dir + pageCount) % pageCount;
      return [nextPage * 2, dir];
    });
  };

  const visible = [
    images[index % images.length],
    images[(index + 1) % images.length],
  ];

  return (
    <>
      {/* ================= SLIDER ================= */}
      <div className="relative h-72 overflow-hidden rounded-xl">

        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute inset-0 grid grid-cols-2 gap-3"
          >

            {visible.map((img, i) => {
              const realIndex = (index + i) % images.length;

              return (
                <div
                  key={`${page}-${img.src}`}
                  onClick={() => {
                    setActive(realIndex);
                    setOpen(true);
                  }}
                  className="relative h-full overflow-hidden rounded-xl border border-[#E7E0D5] bg-[#f5f1e8] cursor-pointer group"
                >
                  <img
                    src={img.src}
                    alt={img.desc}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="p-3 text-xs text-white leading-relaxed">
                      {img.desc}
                    </p>
                  </div>
                </div>
              );
            })}

          </motion.div>
        </AnimatePresence>

        {/* CONTROLS */}
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/40 text-white px-3 py-1 rounded hover:bg-black/60 transition"
        >
          ←
        </button>

        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/40 text-white px-3 py-1 rounded hover:bg-black/60 transition"
        >
          →
        </button>

      </div>

      {/* ================= DOTS ================= */}
      <div className="flex justify-center gap-2 mt-3">
        {Array.from({ length: pageCount }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex([i * 2, i > page ? 1 : -1])}
            className={`w-2 h-2 rounded-full transition-all ${
              i === page
                ? "bg-[#2F6F4E]"
                : "bg-[#E7E0D5]"
            }`}
          />
        ))}
      </div>
  
      {/* ================= LIGHTBOX ================= */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
  
          {/* CLOSE */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-5 right-5 text-white text-2xl"
          >
            ✕
          </button>
  
          {/* PREV */}
          <button
            onClick={() =>
              setActive((prev) =>
                prev === 0 ? images.length - 1 : prev - 1
              )
            }
            className="absolute left-5 text-white text-3xl"
          >
            ←
          </button>
  
          {/* CONTENT */}
          <div className="flex flex-col items-center">
  
            <img
              src={images[active].src}
              className="max-w-[90vw] max-h-[75vh] object-contain rounded-lg shadow-lg"
            />
  
            {/* caption */}
            {images[active].desc && (
              <p className="text-white/80 text-sm mt-4 max-w-xl text-center leading-relaxed">
                {images[active].desc}
              </p>
            )}
  
          </div>
  
          {/* NEXT */}
          <button
            onClick={() =>
              setActive((prev) =>
                prev === images.length - 1 ? 0 : prev + 1
              )
            }
            className="absolute right-5 text-white text-3xl"
          >
            →
          </button>
  
        </div>
      )}
    </>
  );
}