import { motion } from "motion/react";
import { sampleNewArrivals } from "../data/sampleProducts";
import { useNewArrivals } from "../hooks/useQueries";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function NewArrivals() {
  const { data, isLoading } = useNewArrivals();
  const products = data && data.length > 0 ? data : sampleNewArrivals;

  return (
    <section
      id="new-arrivals"
      className="py-20 bg-brand-blush"
      aria-labelledby="new-arrivals-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-brand-maroon font-semibold text-sm tracking-widest uppercase mb-2">
            ✦ Fresh In Store
          </p>
          <h2
            id="new-arrivals-heading"
            className="font-display text-4xl md:text-5xl font-bold text-brand-dark"
          >
            New Arrivals
          </h2>
          <div className="mt-4 w-20 h-1 mx-auto rounded-full bg-brand-gold" />
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Freshly added to our collection — be the first to wear the latest
            trends in ethnic and contemporary fashion.
          </p>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {["sk1", "sk2", "sk3", "sk4"].map((k) => (
              <ProductCardSkeleton key={k} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.08, 0.4) }}
              >
                <ProductCard product={product} showNew />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
