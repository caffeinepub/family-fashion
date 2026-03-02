import { motion } from "motion/react";
import { sampleProducts } from "../data/sampleProducts";
import { useSaleProducts } from "../hooks/useQueries";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function SaleSection() {
  const { data, isLoading } = useSaleProducts();
  const products =
    data && data.length > 0 ? data : sampleProducts.filter((p) => p.isSale);

  if (!isLoading && products.length === 0) return null;

  return (
    <section
      id="sale"
      className="py-20 bg-white"
      aria-labelledby="sale-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-red-500 font-semibold text-sm tracking-widest uppercase mb-2">
            ✦ Hot Deals
          </p>
          <h2
            id="sale-heading"
            className="font-display text-4xl md:text-5xl font-bold text-brand-dark"
          >
            Sale — Up to 50% Off!
          </h2>
          <div className="mt-4 w-20 h-1 mx-auto rounded-full bg-red-500" />
        </motion.div>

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
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
