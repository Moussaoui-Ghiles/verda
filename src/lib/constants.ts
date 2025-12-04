export const SITE_NAME = "Verda Organic";
export const SITE_TAGLINE = "The Soil Remembers";
export const SITE_DESCRIPTION =
  "Premium organic foods sourced from the earth's finest farms. Discover the taste of purity with Verda Organic.";

export const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/story", label: "Our Story" },
  { href: "/sourcing", label: "Sourcing" },
] as const;

export const SOCIAL_LINKS = [
  { href: "https://instagram.com/verdaorganic", label: "Instagram" },
  { href: "https://facebook.com/verdaorganic", label: "Facebook" },
  { href: "https://twitter.com/verdaorganic", label: "Twitter" },
] as const;

export const FOOTER_LINKS = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?category=honey", label: "Honey" },
    { href: "/products?category=oils", label: "Oils" },
    { href: "/products?category=preserves", label: "Preserves" },
  ],
  company: [
    { href: "/story", label: "Our Story" },
    { href: "/sourcing", label: "Sourcing" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;
