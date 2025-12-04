"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Package, Check } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { ProductCard } from "@/components/features";
import { getProductBySlug, products } from "@/data/products";
import { fadeUp, ease } from "@/lib/utils";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <section className="pt-28 pb-4 bg-raw-linen">
        <Container>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sage hover:text-forest-black transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-sm">Back to Products</span>
          </Link>
        </Container>
      </section>

      {/* Product Detail */}
      <section className="py-8 lg:py-16 bg-raw-linen">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <div className="relative aspect-square rounded-lg overflow-hidden bg-clay mb-4">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square rounded overflow-hidden ${
                        selectedImage === index
                          ? "ring-2 ring-living-green"
                          : "opacity-70 hover:opacity-100"
                      } transition-all`}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        fill
                        sizes="100px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
            >
              <p className="overline text-living-green mb-3">{product.category}</p>
              <h1 className="heading-1 text-forest-black mb-4">{product.name}</h1>
              <p className="text-3xl text-forest-black mb-6">${product.price}</p>

              <p className="body-large text-sage mb-8">{product.description}</p>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-clay">
                <div className="flex items-center gap-2 text-sage">
                  <MapPin size={18} />
                  <span className="text-sm">{product.origin}</span>
                </div>
                <div className="flex items-center gap-2 text-sage">
                  <Package size={18} />
                  <span className="text-sm">{product.weight}</span>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="flex items-center border border-clay rounded">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-forest-black hover:bg-warm-stone transition-colors"
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span className="px-4 py-3 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-forest-black hover:bg-warm-stone transition-colors"
                  >
                    +
                  </button>
                </div>
                <button
                  className="flex-1 min-w-[200px] px-8 py-4 bg-forest-black text-raw-linen font-medium rounded hover:bg-deep-moss transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!product.inStock}
                >
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>

              {/* Ingredients */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-forest-black mb-3">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="px-3 py-1 bg-warm-stone text-sage text-sm rounded-full"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 text-sm text-sage">
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-living-green" />
                  <span>Certified Organic</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-living-green" />
                  <span>Small Batch</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-living-green" />
                  <span>Free Shipping $75+</span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Long Description */}
      <Section className="bg-warm-stone">
        <Container>
          <motion.div
            {...fadeUp}
            className="max-w-3xl mx-auto"
          >
            <h2 className="heading-3 text-forest-black mb-8">About This Product</h2>
            <div className="prose prose-lg text-sage">
              {product.longDescription.split("\n\n").map((paragraph, index) => (
                <p key={index} className="mb-6 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <Section className="bg-raw-linen">
          <Container>
            <motion.div {...fadeUp} className="mb-12">
              <h2 className="heading-2 text-forest-black">You Might Also Like</h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
