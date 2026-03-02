import { Menu, Scissors, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCartItemCount } from "../hooks/useQueries";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Ladies", href: "#ladies" },
  { label: "Men", href: "#men" },
  { label: "Kids", href: "#kids" },
  { label: "Sale", href: "#sale" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: cartCount } = useCartItemCount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = cartCount ? Number(cartCount) : 0;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-maroon text-white header-scrolled"
            : "bg-brand-maroon/95 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-2.5 group"
              aria-label="Family Fashion – Home"
            >
              <div className="w-9 h-9 rounded-full bg-brand-gold flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Scissors className="w-5 h-5 text-brand-dark" strokeWidth={2} />
              </div>
              <span className="font-display font-bold text-xl md:text-2xl text-white leading-tight">
                Family <span className="text-brand-gold">Fashion</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link text-white/90 hover:text-brand-gold text-sm font-medium tracking-wide uppercase"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Cart + Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="#cart"
                className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label={`Cart: ${count} items`}
              >
                <ShoppingBag className="w-6 h-6 text-white" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-gold text-brand-dark text-xs font-bold rounded-full flex items-center justify-center">
                    {count > 99 ? "99+" : count}
                  </span>
                )}
              </a>

              <button
                type="button"
                className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="w-6 h-6 text-white" />
                ) : (
                  <Menu className="w-6 h-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <button
          type="button"
          className={`absolute inset-0 w-full h-full bg-black/50 transition-opacity duration-300 cursor-default ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
          aria-label="Close menu"
          tabIndex={mobileOpen ? 0 : -1}
        />

        {/* Drawer panel */}
        <nav
          className={`absolute top-0 left-0 bottom-0 w-72 bg-brand-dark flex flex-col pt-20 pb-8 px-6 transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Mobile navigation"
        >
          {/* Brand mark */}
          <div className="flex items-center gap-2 mb-8 pb-6 border-b border-white/10">
            <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center">
              <Scissors className="w-4 h-4 text-brand-dark" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Family <span className="text-brand-gold">Fashion</span>
            </span>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-3 text-white/80 hover:text-brand-gold font-medium text-base tracking-wide border-b border-white/10 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <div className="mt-auto pt-6">
            <p className="text-white/40 text-xs text-center">
              © {new Date().getFullYear()} Family Fashion
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
