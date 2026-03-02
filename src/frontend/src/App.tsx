import { Toaster } from "@/components/ui/sonner";
import CategorySection from "./components/CategorySection";
import FeaturedProducts from "./components/FeaturedProducts";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import NewArrivals from "./components/NewArrivals";
import SaleSection from "./components/SaleSection";
import SpecialOffersBanner from "./components/SpecialOffersBanner";
import WhatsAppButton from "./components/WhatsAppButton";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white font-body">
        {/* Skip to main content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-maroon focus:text-white focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content">
          <HeroSection />
          <SpecialOffersBanner />
          <CategorySection />
          <FeaturedProducts />
          <NewArrivals />
          <SaleSection />
        </main>

        <Footer />
        <WhatsAppButton />
        <Toaster richColors position="bottom-left" />
      </div>
    </CartProvider>
  );
}
