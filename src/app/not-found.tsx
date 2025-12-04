"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import { Container } from "@/components/layout";
import { ease } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-raw-linen">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="text-8xl font-serif text-living-green/30 mb-6">404</p>
          <h1 className="heading-2 text-forest-black mb-4">Page Not Found</h1>
          <p className="body-large text-sage mb-8">
            The page you are looking for has wandered off the farm. We will get you
            back to familiar ground.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 border border-clay text-forest-black rounded hover:border-forest-black transition-colors"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-forest-black text-raw-linen rounded hover:bg-deep-moss transition-colors"
            >
              <Home size={18} />
              Return Home
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
