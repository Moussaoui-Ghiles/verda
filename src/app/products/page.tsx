"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container, Section } from "@/components/layout";
import { ProductCard } from "@/components/features";
import { products, categories } from "@/data/products";
import { fadeUp, staggerContainer, ease } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredProducts = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-raw-linen">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-2xl"
          >
            <p className="overline text-living-green mb-4">Our Collection</p>
            <h1 className="heading-1 text-forest-black mb-6">
              Products Grown with Purpose
            </h1>
            <p className="body-large text-sage">
              Every item in our collection tells a story of place, practice, and patience.
              These are foods that take time — and taste like it.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-warm-stone border-y border-clay">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => setActiveCategory(null)}
              className={cn(
                "px-5 py-2 text-sm rounded-full transition-all duration-300",
                activeCategory === null
                  ? "bg-forest-black text-raw-linen"
                  : "bg-transparent text-forest-black border border-clay hover:border-forest-black"
              )}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                onClick={() => setActiveCategory(category.slug)}
                className={cn(
                  "px-5 py-2 text-sm rounded-full transition-all duration-300",
                  activeCategory === category.slug
                    ? "bg-forest-black text-raw-linen"
                    : "bg-transparent text-forest-black border border-clay hover:border-forest-black"
                )}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Product Grid */}
      <Section className="bg-raw-linen">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="whileInView"
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </motion.div>

          {filteredProducts.length === 0 && (
            <motion.div
              {...fadeUp}
              className="text-center py-16"
            >
              <p className="text-sage body-large">
                No products found in this category.
              </p>
            </motion.div>
          )}
        </Container>
      </Section>

      {/* Bottom CTA */}
      <section className="py-16 bg-deep-moss">
        <Container>
          <motion.div
            {...fadeUp}
            className="text-center"
          >
            <h2 className="heading-3 text-raw-linen mb-4">
              Looking for Something Specific?
            </h2>
            <p className="text-raw-linen/70 mb-6">
              We source ingredients on request. Tell us what you need.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-aged-brass text-forest-black font-medium rounded hover:bg-aged-brass/90 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
