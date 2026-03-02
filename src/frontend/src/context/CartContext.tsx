import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

interface CartContextValue {
  wishlist: Set<string>;
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
}

const CartContext = createContext<CartContextValue>({
  wishlist: new Set(),
  toggleWishlist: () => {},
  isWishlisted: () => false,
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isWishlisted = useCallback(
    (id: string) => wishlist.has(id),
    [wishlist],
  );

  return (
    <CartContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  return useContext(CartContext);
}
