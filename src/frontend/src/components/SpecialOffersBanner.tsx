const offerText =
  "🎉 FLAT 30% OFF on Sarees  |  ₹499 Kurties  |  Buy 2 Get 1 Free on Kids Wear  |  NEW ARRIVALS: Lehengas from ₹999  |  FREE SHIPPING on orders above ₹999  |  Grand Sale — Up to 50% Off!  |  Exclusive Festive Collection Now Live  |  ";

export default function SpecialOffersBanner() {
  // Duplicate the text to create seamless loop
  const text = offerText.repeat(2);

  return (
    <div
      className="py-3 overflow-hidden relative"
      style={{ background: "oklch(0.18 0.09 0)" }}
      aria-label="Special offers"
    >
      <div className="marquee-track whitespace-nowrap">
        <span
          className="text-sm font-semibold tracking-wide"
          style={{ color: "oklch(0.89 0.185 98)" }}
        >
          {text}
        </span>
        <span
          className="text-sm font-semibold tracking-wide"
          style={{ color: "oklch(0.89 0.185 98)" }}
          aria-hidden="true"
        >
          {text}
        </span>
      </div>
    </div>
  );
}
