import { motion } from "motion/react";
import { sampleFeaturedProducts } from "../data/sampleProducts";
import { useFeaturedProducts } from "../hooks/useQueries";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function FeaturedProducts() {
  const { data, isLoading } = useFeaturedProducts();
  const products = data && data.length > 0 ? data : sampleFeaturedProducts;

  return (
    <section
      id="featured"
      className="py-20 bg-white"
      aria-labelledby="featured-heading"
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
            ✦ Curated for You
          </p>
          <h2
            id="featured-heading"
            className="font-display text-4xl md:text-5xl font-bold text-brand-dark"
          >
            Featured Collection
          </h2>
          <div className="mt-4 w-20 h-1 mx-auto rounded-full bg-brand-gold" />
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"].map(
              (k) => (
                <ProductCardSkeleton key={k} />
              ),
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.06, 0.4) }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        {/* View all button */}
        <div className="mt-12 text-center">
          <a
            href="#all"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-brand-maroon text-brand-maroon font-semibold hover:bg-brand-maroon hover:text-white transition-all duration-200"
          >
            View All Products →
          </a>
        </div>
      </div>
    </section>
  );
}
