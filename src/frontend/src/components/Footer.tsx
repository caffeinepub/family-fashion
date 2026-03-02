import { Scissors } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Ladies' Wear", href: "#ladies" },
  { label: "Men's Wear", href: "#men" },
  { label: "Kids' Wear", href: "#kids" },
  { label: "Sale", href: "#sale" },
  { label: "Contact Us", href: "#contact" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: SiFacebook,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: SiInstagram,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com",
    icon: SiX,
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: SiYoutube,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="text-white"
      style={{ background: "oklch(0.15 0.08 0)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.89 0.185 98)" }}
              >
                <Scissors
                  className="w-5 h-5"
                  style={{ color: "oklch(0.18 0.05 20)" }}
                />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Family{" "}
                <span style={{ color: "oklch(0.89 0.185 98)" }}>Fashion</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Crafting fashion for the whole family since 2010. Trusted by
              50,000+ happy customers across India.
            </p>
            <p className="text-white/40 text-xs italic">
              "Where style meets tradition"
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3
              className="font-display font-semibold text-lg mb-5"
              style={{ color: "oklch(0.89 0.185 98)" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h3
              className="font-display font-semibold text-lg mb-5"
              style={{ color: "oklch(0.89 0.185 98)" }}
            >
              Contact Us
            </h3>
            <address className="not-italic space-y-3 text-sm text-white/60">
              <p className="flex gap-2">
                <span aria-hidden="true">📍</span>
                <span>
                  123 Fashion Street,
                  <br />
                  Chennai, Tamil Nadu 600001
                </span>
              </p>
              <p className="flex gap-2">
                <span aria-hidden="true">📞</span>
                <a
                  href="tel:+919876543210"
                  className="hover:text-white transition-colors"
                >
                  +91 98765 43210
                </a>
              </p>
              <p className="flex gap-2">
                <span aria-hidden="true">✉️</span>
                <a
                  href="mailto:info@familyfashion.in"
                  className="hover:text-white transition-colors"
                >
                  info@familyfashion.in
                </a>
              </p>
              <p className="flex gap-2">
                <span aria-hidden="true">⏰</span>
                <span>Mon – Sat: 10am – 8pm</span>
              </p>
            </address>
          </div>

          {/* Column 4 — Follow Us */}
          <div>
            <h3
              className="font-display font-semibold text-lg mb-5"
              style={{ color: "oklch(0.89 0.185 98)" }}
            >
              Follow Us
            </h3>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors text-white/60"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <div
              className="rounded-xl p-4 border border-white/10"
              style={{ background: "oklch(0.20 0.06 0)" }}
            >
              <p className="text-white/80 text-sm font-medium mb-2">
                📬 Subscribe for Offers
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-gold"
                  aria-label="Email for newsletter"
                />
                <button
                  type="button"
                  className="px-3 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    background: "oklch(0.89 0.185 98)",
                    color: "oklch(0.18 0.05 20)",
                  }}
                >
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/40 text-xs">
          <p>© {year} Family Fashion. All rights reserved.</p>
          <p>
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
