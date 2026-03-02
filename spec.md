# Family Fashion

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full e-commerce website for Indian clothing shop "Family Fashion"
- Header with logo, navigation (Home, Ladies, Men, Kids, Sale, Contact), cart icon with badge, sticky on scroll, hamburger menu for mobile
- Hero section with tagline "Dress Your Family in Style", Shop Now CTA button
- Category cards section: Ladies Wear, Men's Wear, Kids Wear — clickable with hover effects
- Featured Products section: 8-12 product cards with CSS placeholder image, name, ₹ price, original price (strikethrough), discount badge, star rating, Add to Cart button, wishlist heart icon
- Special Offers scrolling marquee banner
- New Arrivals section with "NEW" badge on select products
- Footer with shop info, address, phone, social media links, quick links
- WhatsApp floating button for customer support
- Cart state: item count badge on cart icon, add/remove items
- Product data: sample Indian clothing names, ₹299–₹2999 price range, categories for Ladies/Men/Kids

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan

### Backend
- Products actor: store product list with fields (id, name, category, subcategory, price, originalPrice, isNew, isSale, rating, colorHex)
- Cart actor: add/remove/get cart items per anonymous session (or in-memory)
- Categories query: return Ladies / Men / Kids category info

### Frontend
- App layout: sticky header, main content, footer
- Header component: logo SVG, nav links, cart badge, hamburger menu
- HeroSection: full-width banner with tagline, Shop Now button
- CategorySection: 3 card grid with CSS icons/illustrations
- FeaturedProducts: product card grid, cart state, wishlist toggle
- SpecialOffersBanner: CSS marquee scrolling text
- NewArrivals: filtered product grid with NEW badge
- Footer: multi-column layout with contact info and social links
- WhatsAppButton: fixed floating button bottom-right
- Cart sidebar or badge counter wired to backend cart state
- Fonts: Playfair Display + Lato via Google Fonts import
