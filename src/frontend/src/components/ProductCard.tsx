import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { useCartContext } from "../context/CartContext";
import { useAddToCart } from "../hooks/useQueries";

interface ProductCardProps {
  product: Product;
  showNew?: boolean;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <span
            key={star}
            className={
              filled || half ? "star-filled text-sm" : "star-empty text-sm"
            }
            aria-hidden="true"
          >
            {filled ? "★" : half ? "⭐" : "☆"}
          </span>
        );
      })}
      <span className="ml-1 text-xs text-muted-foreground">
        ({rating.toFixed(1)})
      </span>
    </div>
  );
}

export default function ProductCard({ product, showNew }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useCartContext();
  const addToCart = useAddToCart();
  const wishlisted = isWishlisted(product.id.toString());

  const [adding, setAdding] = useState(false);

  const price = Number(product.price);
  const originalPrice = Number(product.originalPrice);
  const discountPct =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await addToCart.mutateAsync({
        productId: product.id,
        quantity: BigInt(1),
      });
      toast.success(`${product.name} added to cart!`);
    } catch {
      toast.error("Failed to add to cart. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = () => {
    toggleWishlist(product.id.toString());
    toast(
      wishlisted
        ? `${product.name} removed from wishlist`
        : `${product.name} added to wishlist ♥`,
    );
  };

  return (
    <article className="product-card bg-white rounded-xl overflow-hidden border border-border group">
      {/* Product image placeholder */}
      <div
        className="relative h-52 overflow-hidden"
        style={{ backgroundColor: product.colorHex || "#c4a882" }}
      >
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${product.colorHex}cc 0%, ${product.colorHex}55 60%, transparent 100%)`,
          }}
        />

        {/* Product name overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
            <span className="text-2xl" aria-hidden="true">
              {getCategoryEmoji(product.category)}
            </span>
          </div>
          <p className="text-white text-center font-semibold text-sm leading-snug drop-shadow px-2">
            {product.name}
          </p>
          <p className="text-white/70 text-xs mt-1 capitalize">
            {product.subcategory}
          </p>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <span className="px-2 py-0.5 rounded text-xs font-bold text-white bg-red-500">
              -{discountPct}%
            </span>
          )}
          {product.isSale && (
            <span
              className="px-2 py-0.5 rounded text-xs font-bold text-brand-dark"
              style={{ background: "oklch(0.89 0.185 98)" }}
            >
              SALE
            </span>
          )}
          {(showNew || product.isNew) && (
            <span className="px-2 py-0.5 rounded text-xs font-bold text-white bg-green-600">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleWishlist}
          className={`heart-btn absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-base transition-colors ${
            wishlisted
              ? "active text-red-500"
              : "text-gray-400 hover:text-red-400"
          }`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
        >
          {wishlisted ? "♥" : "♡"}
        </button>
      </div>

      {/* Card body */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-brand-dark text-base leading-snug mb-1.5 line-clamp-2">
          {product.name}
        </h3>

        <StarRating rating={product.rating} />

        <div className="flex items-baseline gap-2 mt-2.5">
          <span
            className="font-bold text-lg"
            style={{ color: "oklch(0.37 0.155 0)" }}
          >
            ₹{price.toLocaleString("en-IN")}
          </span>
          {originalPrice > price && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
          className="mt-3.5 w-full py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60"
          style={{
            background: "oklch(0.37 0.155 0)",
            color: "white",
          }}
        >
          {adding ? "Adding…" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

function getCategoryEmoji(category: string): string {
  const map: Record<string, string> = {
    ladies: "👗",
    women: "👗",
    men: "👔",
    kids: "👕",
  };
  return map[category.toLowerCase()] ?? "🛍️";
}
