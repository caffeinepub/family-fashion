import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.12 355) 0%, oklch(0.30 0.145 10) 40%, oklch(0.35 0.16 305) 100%)",
      }}
    >
      {/* Decorative pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, oklch(0.89 0.185 98 / 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, oklch(0.89 0.185 98 / 0.2) 0%, transparent 40%),
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              oklch(1 0 0 / 0.03) 40px,
              oklch(1 0 0 / 0.03) 41px
            )
          `,
        }}
      />

      {/* Decorative floral/geometric shapes */}
      <div
        className="absolute top-10 right-10 w-64 h-64 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.89 0.185 98) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.89 0.185 98) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Large decorative mandala-like ring */}
      <div
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-2 opacity-10"
        style={{ borderColor: "oklch(0.89 0.185 98)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border-2 opacity-8"
        style={{ borderColor: "oklch(0.89 0.185 98 / 0.5)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          {/* Pre-title tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border"
              style={{
                borderColor: "oklch(0.89 0.185 98 / 0.5)",
                color: "oklch(0.89 0.185 98)",
                background: "oklch(0.89 0.185 98 / 0.08)",
              }}
            >
              ✦ New Season 2026 ✦
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Dress Your{" "}
            <span style={{ color: "oklch(0.89 0.185 98)" }}>Family</span>
            <br />
            in{" "}
            <span className="italic" style={{ color: "oklch(0.89 0.185 98)" }}>
              Style
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-white/75 text-lg sm:text-xl mb-10 leading-relaxed max-w-lg"
          >
            Premium Indian ethnic &amp; western wear for every occasion. Sarees,
            Kurtas, Lehengas &amp; more — all under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#featured"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "oklch(0.89 0.185 98)",
                color: "oklch(0.18 0.05 20)",
                boxShadow: "0 4px 24px oklch(0.89 0.185 98 / 0.4)",
              }}
            >
              Shop Now →
            </a>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base border-2 border-white/30 text-white hover:border-white/60 hover:bg-white/10 transition-all duration-200"
            >
              View Collections
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 flex gap-10 flex-wrap"
          >
            {[
              { value: "5000+", label: "Products" },
              { value: "50K+", label: "Happy Customers" },
              { value: "15+", label: "Years of Trust" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <span
                  className="font-display text-3xl font-bold"
                  style={{ color: "oklch(0.89 0.185 98)" }}
                >
                  {stat.value}
                </span>
                <span className="text-white/50 text-sm tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16"
          role="img"
          aria-label="decorative wave"
        >
          <title>decorative wave</title>
          <path
            d="M0 80 L0 40 Q360 0 720 40 Q1080 80 1440 40 L1440 80 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
