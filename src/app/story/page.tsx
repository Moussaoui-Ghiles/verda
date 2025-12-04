"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { fadeUp, ease } from "@/lib/utils";

const timeline = [
  {
    year: "1987",
    title: "The First Seeds",
    description:
      "Elena Verda plants her first organic garden on a small plot in rural Virginia. What begins as a family food source becomes a quiet rebellion against industrial agriculture.",
  },
  {
    year: "1994",
    title: "Farmers Market Debut",
    description:
      "Word spreads about the quality of Verda produce. Elena begins selling at the local farmers market, developing the relationships with customers that still define our approach.",
  },
  {
    year: "2003",
    title: "Second Generation",
    description:
      "Elena's daughter Maria takes over operations, expanding the farm and beginning partnerships with other small organic producers who share the Verda philosophy.",
  },
  {
    year: "2015",
    title: "The Verda Collective",
    description:
      "We formalize relationships with a network of family farms across the country. Each partner meets our standards for regenerative practice and fair labor.",
  },
  {
    year: "2020",
    title: "Direct to You",
    description:
      "We launch our online store, making it possible to bring the same quality we offered at farmers markets to tables across the country.",
  },
  {
    year: "Today",
    title: "Growing Forward",
    description:
      "Three generations in, we remain committed to the same principles: organic isn't just a label, it's a relationship between land, farmer, and table.",
  },
];

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
            alt="Organic farm at sunrise"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-black/80 to-forest-black/40" />
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="max-w-2xl"
          >
            <p className="overline text-aged-brass mb-6">Our Story</p>
            <h1 className="heading-hero text-raw-linen mb-6">
              Three Generations of Growing What Matters
            </h1>
            <p className="body-large text-raw-linen/80">
              We did not set out to build a brand. We set out to grow food the way
              our grandmother taught us — with respect for the soil and the seasons.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Introduction */}
      <Section className="bg-raw-linen">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <h2 className="heading-2 text-forest-black mb-6">
                It Started in a Garden
              </h2>
              <p className="body-large text-sage mb-6">
                In 1987, Elena Verda looked at her small family plot of land and
                made a decision. While neighbors were adopting the new chemicals
                that promised bigger yields, she would grow food the old way.
              </p>
              <p className="text-sage mb-6">
                Her neighbors thought she was impractical. Perhaps she was. But the
                tomatoes that came from her garden tasted the way tomatoes used to
                taste. The herbs had scent. The soil grew darker and richer each year
                instead of lighter and depleted.
              </p>
              <p className="text-sage">
                Word spread. First to family, then neighbors, then the farmers market.
                People remembered what food could be when grown with intention rather
                than intervention.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80"
                  alt="Hands holding fresh vegetables"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-aged-brass/20 rounded-lg -z-10" />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section className="bg-warm-stone">
        <Container>
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="overline text-living-green mb-4">Our Journey</p>
            <h2 className="heading-2 text-forest-black">
              From Garden to Your Table
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-clay hidden md:block" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative grid lg:grid-cols-2 gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "" : "lg:direction-rtl"
                }`}
              >
                <div
                  className={`${
                    index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:order-2 lg:pl-16"
                  }`}
                >
                  <span className="inline-block px-4 py-1 bg-living-green text-raw-linen text-sm rounded-full mb-3">
                    {item.year}
                  </span>
                  <h3 className="heading-3 text-forest-black mb-3">{item.title}</h3>
                  <p className="text-sage">{item.description}</p>
                </div>
                <div
                  className={`hidden lg:block ${index % 2 === 0 ? "" : "lg:order-1"}`}
                />
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-8 lg:left-1/2 top-0 w-4 h-4 rounded-full bg-living-green border-4 border-warm-stone -translate-x-1/2" />
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Philosophy */}
      <Section className="bg-forest-black">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80"
                  alt="Rich organic soil"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="order-1 lg:order-2">
              <p className="overline text-aged-brass mb-4">Our Philosophy</p>
              <h2 className="heading-2 text-raw-linen mb-6">
                The Soil Remembers
              </h2>
              <p className="body-large text-raw-linen/70 mb-6">
                Industrial agriculture treats soil as a medium — something to hold
                plants upright while chemicals do the work. We see soil as a living
                system, a community of organisms that took millions of years to develop.
              </p>
              <p className="text-raw-linen/60 mb-8">
                When you grow food organically and regeneratively, you are not just
                avoiding harm. You are actively building soil health, increasing
                biodiversity, sequestering carbon. The land gets better each year,
                not worse.
              </p>
              <p className="text-raw-linen/60">
                This is what we mean when we say the soil remembers. It remembers
                generations of care. And you can taste that memory in every bite.
              </p>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-living-green">
        <Container>
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <h2 className="heading-2 text-raw-linen mb-6">
              Taste the Difference
            </h2>
            <p className="body-large text-raw-linen/80 mb-8">
              Words can only convey so much. The real proof is in the food itself.
              We invite you to taste what three generations of care can produce.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-aged-brass text-forest-black font-medium rounded hover:bg-aged-brass/90 transition-colors group"
            >
              Explore Our Products
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
