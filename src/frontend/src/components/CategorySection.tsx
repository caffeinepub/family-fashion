import { motion } from "motion/react";

const categories = [
  {
    id: "ladies",
    name: "Ladies' Wear",
    subtitle: "Sarees · Kurties · Lehengas · Suits · Blouses",
    emoji: "👗",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.18 340) 0%, oklch(0.42 0.14 0) 100%)",
    href: "#ladies",
    badge: "1200+ styles",
  },
  {
    id: "men",
    name: "Men's Wear",
    subtitle: "Shirts · Kurtas · Dhotis · Trousers · Innerwear",
    emoji: "👔",
    gradient:
      "linear-gradient(135deg, oklch(0.38 0.16 255) 0%, oklch(0.28 0.10 260) 100%)",
    href: "#men",
    badge: "800+ styles",
  },
  {
    id: "kids",
    name: "Kids' Wear",
    subtitle: "Frocks · T-Shirts · Shorts · Uniforms · Ethnic",
    emoji: "👕",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.14 175) 0%, oklch(0.40 0.12 190) 100%)",
    href: "#kids",
    badge: "600+ styles",
  },
];

export default function CategorySection() {
  return (
    <section
      id="categories"
      className="py-20 bg-brand-blush"
      aria-labelledby="category-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-brand-maroon font-semibold text-sm tracking-widest uppercase mb-2">
            ✦ Collections
          </p>
          <h2
            id="category-heading"
            className="font-display text-4xl md:text-5xl font-bold text-brand-dark"
          >
            Shop by Category
          </h2>
          <div className="mt-4 w-20 h-1 mx-auto rounded-full bg-brand-gold" />
        </motion.div>

        {/* Category cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href={cat.href}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="category-card block relative overflow-hidden rounded-2xl"
              style={{ background: cat.gradient, minHeight: "280px" }}
              aria-label={`Shop ${cat.name}`}
            >
              {/* Badge */}
              <span className="absolute top-4 right-4 text-xs font-semibold text-white/90 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
                {cat.badge}
              </span>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                {/* Big emoji icon */}
                <div
                  className="text-6xl mb-4 drop-shadow-lg"
                  aria-hidden="true"
                >
                  {cat.emoji}
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  {cat.name}
                </h3>
                <p className="text-white/70 text-sm mb-5">{cat.subtitle}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:gap-3 transition-all">
                  Explore Now{" "}
                  <span
                    className="inline-block transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
              </div>

              {/* Decorative circle */}
              <div
                className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-white/10"
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
