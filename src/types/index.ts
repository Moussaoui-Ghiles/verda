export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  origin: string;
  weight: string;
  ingredients: string[];
  tastingNotes?: string[];
  featured: boolean;
  inStock: boolean;
}

export type ProductCategory = "honey" | "oils" | "preserves" | "grains" | "spices";

export interface CategoryInfo {
  slug: ProductCategory;
  name: string;
  description: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SocialLink {
  href: string;
  label: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  image?: string;
}
