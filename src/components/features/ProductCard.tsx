"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types";
import { staggerItem } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      variants={staggerItem}
      custom={index}
      className="group"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] mb-6 rounded-2xl overflow-hidden bg-clay">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <span className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/95 backdrop-blur-sm text-forest-black text-sm font-medium rounded-full shadow-lg">
              View Details
              <ArrowRight size={14} />
            </span>
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 bg-forest-black/60 backdrop-blur-sm flex items-center justify-center">
              <span className="px-5 py-2.5 bg-white text-forest-black text-sm font-medium rounded-full">
                Out of Stock
              </span>
            </div>
          )}
        </div>
        <div className="space-y-2">
          <p className="overline text-sage">
            {product.category}
          </p>
          <h3 className="heading-4 text-forest-black group-hover:text-living-green transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-lg font-medium text-forest-black">${product.price}</p>
        </div>
      </Link>
    </motion.article>
  );
}
