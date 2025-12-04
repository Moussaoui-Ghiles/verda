"use client";

import Link from "next/link";
import { Instagram, Facebook, Twitter, ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { SITE_NAME, SITE_TAGLINE, FOOTER_LINKS, SOCIAL_LINKS } from "@/lib/constants";

const socialIcons = {
  Instagram: Instagram,
  Facebook: Facebook,
  Twitter: Twitter,
};

export function Footer() {
  return (
    <footer className="bg-forest-black text-raw-linen relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(201,169,98,0.05),transparent_50%)]" />

      <Container className="relative">
        <div className="py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">
            <div className="lg:col-span-5">
              <Link href="/" className="inline-block group">
                <h2 className="font-serif text-4xl lg:text-5xl tracking-tight group-hover:text-aged-brass transition-colors duration-300">
                  {SITE_NAME}
                </h2>
              </Link>
              <p className="mt-3 text-aged-brass text-sm tracking-[0.15em] uppercase">
                {SITE_TAGLINE}
              </p>
              <p className="mt-8 text-white/60 leading-relaxed max-w-md">
                Connecting you to the earth through thoughtfully sourced organic
                foods. Every product tells the story of the land it came from.
              </p>

              <div className="flex items-center gap-2 mt-10">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = socialIcons[social.label as keyof typeof socialIcons];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-white/5 text-white/60 hover:bg-aged-brass hover:text-forest-black transition-all duration-300"
                      aria-label={social.label}
                    >
                      <Icon size={18} strokeWidth={1.5} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10 lg:gap-8">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6 font-medium">
                  Shop
                </h3>
                <ul className="space-y-4">
                  {FOOTER_LINKS.shop.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors duration-300"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={12} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6 font-medium">
                  Company
                </h3>
                <ul className="space-y-4">
                  {FOOTER_LINKS.company.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors duration-300"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={12} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6 font-medium">
                  Newsletter
                </h3>
                <p className="text-sm text-white/60 mb-5 leading-relaxed">
                  Seasonal updates, recipes, and farm stories.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-aged-brass/50 focus:bg-white/10 transition-all duration-300"
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-3 bg-aged-brass text-forest-black text-sm font-semibold rounded-lg hover:bg-white transition-all duration-300"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="py-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-white/40">
              © {new Date().getFullYear()} {SITE_NAME}. Cultivated with care.
            </p>
            <div className="flex items-center gap-8">
              {FOOTER_LINKS.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
