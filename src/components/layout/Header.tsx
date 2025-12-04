"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Container } from "./Container";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out",
          isScrolled
            ? "bg-raw-linen/98 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.05)]"
            : "bg-gradient-to-b from-black/40 to-transparent"
        )}
      >
        <Container>
          <nav className="flex items-center justify-between h-20 lg:h-24">
            <Link
              href="/"
              className={cn(
                "relative z-10 font-serif text-2xl lg:text-3xl tracking-tight transition-colors duration-500",
                isScrolled ? "text-forest-black" : "text-white"
              )}
            >
              {SITE_NAME}
            </Link>

            <div className="hidden lg:flex items-center gap-10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-sm tracking-wide font-medium transition-colors duration-500 group py-2",
                    isScrolled
                      ? "text-forest-black/70 hover:text-forest-black"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full",
                      isScrolled ? "bg-living-green" : "bg-aged-brass"
                    )}
                  />
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <button
                type="button"
                className={cn(
                  "relative p-3 rounded-full transition-all duration-300",
                  isScrolled
                    ? "text-forest-black/70 hover:text-forest-black hover:bg-warm-stone"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                )}
                aria-label="Shopping cart"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-aged-brass rounded-full" />
              </button>
              <Link
                href="/contact"
                className={cn(
                  "px-6 py-2.5 text-sm font-medium tracking-wide rounded-full transition-all duration-300",
                  isScrolled
                    ? "bg-forest-black text-raw-linen hover:bg-deep-moss"
                    : "bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20"
                )}
              >
                Contact
              </Link>
            </div>

            <button
              type="button"
              className={cn(
                "lg:hidden relative z-10 p-2 rounded-full transition-all duration-300",
                isMobileMenuOpen
                  ? "text-forest-black"
                  : isScrolled
                  ? "text-forest-black hover:bg-warm-stone"
                  : "text-white hover:bg-white/10"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X size={24} strokeWidth={1.5} />
              ) : (
                <Menu size={24} strokeWidth={1.5} />
              )}
            </button>
          </nav>
        </Container>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 z-40 bg-raw-linen"
          >
            <Container className="pt-28 pb-12 h-full flex flex-col">
              <nav className="flex-1">
                <ul className="space-y-2">
                  {NAV_LINKS.map((link, index) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        transition: { delay: 0.1 + index * 0.1 },
                      }}
                      exit={{ opacity: 0, x: -30 }}
                    >
                      <Link
                        href={link.href}
                        className="block py-4 text-3xl font-serif text-forest-black hover:text-living-green transition-colors border-b border-clay/50"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.4 } }}
                exit={{ opacity: 0, y: 20 }}
                className="pt-8 border-t border-clay"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center w-full px-8 py-4 bg-forest-black text-raw-linen text-lg font-medium rounded-full hover:bg-deep-moss transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get in Touch
                </Link>
                <p className="mt-6 text-center text-sm text-sage">
                  Organic Since 1987
                </p>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
