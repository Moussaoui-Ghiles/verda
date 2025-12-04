"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Leaf, Mountain, Heart, Star, Quote, Sprout, Sun, Wheat, Utensils } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { staggerContainer, staggerItem, ease } from "@/lib/utils";
import { useRef } from "react";

import { getFeaturedProducts } from "@/data/products";

const featuredProducts = getFeaturedProducts().slice(0, 3);

const values = [
  {
    icon: Leaf,
    title: "The Soil",
    description:
      "We believe the earth is a living archive. Every jar of honey and bottle of oil carries the memory of the soil that bore it.",
  },
  {
    icon: Mountain,
    title: "The Hands",
    description:
      "Our farmers are not industrialists; they are stewards. They work with the rhythm of the seasons, not against it.",
  },
  {
    icon: Heart,
    title: "The Time",
    description:
      "True flavor cannot be rushed. We embrace the slow cure, the long ferment, and the patience required for perfection.",
  },
];

const cycleSteps = [
  {
    icon: Sprout,
    title: "Seed",
    description: "Heirloom varieties, never modified, planted in living soil.",
  },
  {
    icon: Sun,
    title: "Growth",
    description: "Nurtured by sun and rain, free from synthetic intervention.",
  },
  {
    icon: Wheat,
    title: "Harvest",
    description: "Gathered at peak vitality to preserve potency and flavor.",
  },
  {
    icon: Utensils,
    title: "Table",
    description: "Nourishment that honors the earth and the body.",
  },
];

const testimonials = [
  {
    quote: "The olive oil changed how I think about cooking. You can taste the care in every drop.",
    author: "Sarah Chen",
    role: "Home Chef, Brooklyn",
  },
  {
    quote: "Finally, food that tastes the way my grandmother described. This is what real means.",
    author: "Marcus Williams",
    role: "Restaurant Owner, Portland",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Parallax */}
        <motion.div style={{ y: heroImageY }} className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1920&q=80"
            alt="Fresh organic vegetables arranged beautifully"
            fill
            className="object-cover scale-110"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </motion.div>

        {/* Hero Content */}
        <Container className="relative z-10 pt-24 pb-16 md:pt-32 md:pb-20">
          <motion.div
            style={{ opacity: heroOpacity }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
                <span className="w-2 h-2 bg-aged-brass rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium tracking-wide">
                  Organic Since 1987
                </span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease }}
              className="heading-hero text-white mb-8"
            >
              The Soil Remembers
              <br />
              <span className="text-aged-brass">What We Have Forgotten</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
              className="text-xl md:text-2xl text-white/80 max-w-2xl mb-12 leading-relaxed font-light"
            >
              We are forgetting how to eat. In a world of industrial abundance, true nourishment has become rare.
              Verda is a return to the source—to food that remembers where it came from.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/products"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-aged-brass text-forest-black font-semibold rounded-full hover:bg-white transition-all duration-500 hover:shadow-[0_0_40px_rgba(201,169,98,0.3)]"
              >
                Explore Collection
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
              <Link
                href="/story"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-sm text-white font-medium rounded-full border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-500"
              >
                Our Story
              </Link>
            </motion.div>
          </motion.div>
        </Container>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-white/50 text-xs uppercase tracking-[0.2em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"
          />
        </motion.div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-6 bg-forest-black border-y border-white/5">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-center">
            <div>
              <p className="text-2xl md:text-3xl font-serif text-aged-brass">12</p>
              <p className="text-xs text-white/50 uppercase tracking-wider mt-1">Partner Farms</p>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/10" />
            <div>
              <p className="text-2xl md:text-3xl font-serif text-aged-brass">37</p>
              <p className="text-xs text-white/50 uppercase tracking-wider mt-1">Years Organic</p>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/10" />
            <div>
              <p className="text-2xl md:text-3xl font-serif text-aged-brass">100%</p>
              <p className="text-xs text-white/50 uppercase tracking-wider mt-1">Traceable</p>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/10" />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-aged-brass text-aged-brass" />
              ))}
              <p className="text-xs text-white/50 ml-2">4.9 Rating</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Value Propositions */}
      <Section className="bg-raw-linen relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(74,93,63,0.03),transparent_50%)]" />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <p className="overline text-living-green mb-6">Our Covenant</p>
            <h2 className="heading-2 text-forest-black mb-6">
              A Vow to the Earth
            </h2>
            <p className="text-lg text-sage leading-relaxed">
              We do not just buy and sell. We enter into a covenant with the land and those who tend it.
              This is our promise of purity, potency, and permanence.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 lg:gap-12"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={staggerItem}
                className="group relative p-10 rounded-2xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-500"
              >
                <div className="absolute top-0 left-10 w-12 h-1 bg-gradient-to-r from-aged-brass to-terracotta rounded-full transform -translate-y-1/2" />
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-living-green/5 text-living-green mb-8 group-hover:bg-living-green group-hover:text-white transition-all duration-500">
                  <value.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="heading-4 text-forest-black mb-4">
                  {value.title}
                </h3>
                <p className="text-sage leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* The Cycle Section */}
      <Section className="bg-white relative overflow-hidden">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <p className="overline text-aged-brass mb-6">The Process</p>
            <h2 className="heading-2 text-forest-black mb-6">
              The Cycle of Life
            </h2>
            <p className="text-lg text-sage leading-relaxed">
              We honor the ancient rhythm of agriculture. It is a simple, sacred cycle that has sustained humanity for millennia.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-aged-brass/30 to-transparent" />

            {cycleSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2, ease }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-raw-linen border border-aged-brass/20 flex items-center justify-center mb-6 relative z-10 group-hover:border-aged-brass/50 transition-colors duration-500">
                  <step.icon size={32} className="text-living-green group-hover:text-aged-brass transition-colors duration-500" strokeWidth={1} />
                </div>
                <h3 className="heading-4 text-forest-black mb-3">{step.title}</h3>
                <p className="text-sm text-sage max-w-[150px]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section >

      {/* Featured Products */}
      < Section className="bg-warm-stone relative" >
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16"
          >
            <div className="max-w-xl">
              <p className="overline text-living-green mb-6">From the Collection</p>
              <h2 className="heading-2 text-forest-black mb-4">
                Curated Essentials
              </h2>
              <p className="text-sage text-lg">
                Each product represents hundreds of hours of cultivation, patience, and craft.
                These are the most-loved selections from our collection.
              </p>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-forest-black font-medium hover:text-living-green transition-colors"
            >
              View Full Collection
              <ArrowRight
                size={18}
                className="group-hover:translate-x-2 transition-transform duration-300"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredProducts.map((product) => (
              <motion.article
                key={product.name}
                variants={staggerItem}
                className="group"
              >
                <Link href={`/products/${product.slug}`} className="block">
                  <div className="relative aspect-[4/5] mb-6 rounded-2xl overflow-hidden bg-clay img-zoom">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/95 backdrop-blur-sm text-forest-black text-sm font-medium rounded-full">
                        View Details
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="overline text-sage">{product.category}</p>
                    <h3 className="heading-4 text-forest-black group-hover:text-living-green transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-lg font-medium text-forest-black">${product.price}</p>
                    {product.tastingNotes && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {product.tastingNotes.map((note) => (
                          <span key={note} className="text-xs uppercase tracking-wider text-aged-brass border border-aged-brass/20 px-2 py-1 rounded-full">
                            {note}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </Section >

      {/* Story Teaser */}
      < Section className="bg-forest-black overflow-hidden relative" >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,169,98,0.1),transparent_50%)]" />
        <Container className="relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="overline text-aged-brass mb-6">Our Heritage</p>
              <h2 className="heading-2 text-white mb-8">
                Three Generations Rooted in Purpose
              </h2>
              <div className="space-y-6 mb-10">
                <p className="text-xl text-white/80 leading-relaxed font-light">
                  In 1987, Elena Verda planted her first organic seeds—not to build a brand,
                  but to grow food the way her grandmother taught her.
                </p>
                <p className="text-white/60 leading-relaxed">
                  Three generations later, we still farm the same land with the same conviction:
                  that food grown with intention carries something that factory farms cannot replicate.
                  Call it terroir, call it love, call it the soil remembering.
                </p>
              </div>
              <Link
                href="/story"
                className="group inline-flex items-center gap-3 text-aged-brass font-medium hover:text-white transition-colors duration-300"
              >
                <span>Read Our Full Story</span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-2 transition-transform duration-300"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/images/story.png"
                  alt="Golden hour over organic farmland"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-aged-brass/20 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-aged-brass/10 rounded-2xl -z-10" />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section className="bg-raw-linen">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="text-center mb-16"
          >
            <p className="overline text-living-green mb-6">What People Say</p>
            <h2 className="heading-2 text-forest-black">
              Trusted by Those Who Taste the Difference
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.blockquote
                key={testimonial.author}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2, ease }}
                className="relative p-10 bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
              >
                <Quote size={32} className="text-aged-brass/30 mb-6" />
                <p className="text-xl text-forest-black leading-relaxed mb-8 font-light italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-living-green/10 flex items-center justify-center">
                    <span className="text-living-green font-semibold">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-forest-black">{testimonial.author}</p>
                    <p className="text-sm text-sage">{testimonial.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </Container>
      </Section>

      {/* Newsletter */}
      <Section className="bg-deep-moss relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(201,169,98,0.15),transparent_50%)]" />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="max-w-2xl mx-auto text-center"
          >
            <p className="overline text-aged-brass mb-6">Stay Connected</p>
            <h2 className="heading-2 text-white mb-6">
              Join the Growing Season
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed">
              Seasonal harvest updates, recipes from our kitchen, and stories from the farms.
              Thoughtful content, never more than twice a month.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-aged-brass/50 focus:bg-white/10 transition-all duration-300"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 bg-aged-brass text-forest-black font-semibold rounded-full hover:bg-white transition-all duration-300 whitespace-nowrap hover:shadow-[0_0_30px_rgba(201,169,98,0.4)]"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-white/40 mt-6">
              No spam, unsubscribe anytime. We respect your inbox.
            </p>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
