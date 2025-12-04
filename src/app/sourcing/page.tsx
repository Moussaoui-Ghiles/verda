"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Leaf, Users, Award } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { fadeUp, staggerContainer, staggerItem, ease } from "@/lib/utils";

const partners = [
  {
    name: "Blue Ridge Apiaries",
    location: "Virginia",
    specialty: "Raw Honey",
    description:
      "Fourth-generation beekeepers managing over 200 hives in the Blue Ridge Mountains. Their bees forage on wildflower meadows untouched by pesticides.",
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=80",
  },
  {
    name: "Central Coast Olive Estate",
    location: "California",
    specialty: "Olive Oil",
    description:
      "A family operation pressing olives within hours of harvest. Their groves have been organic for over 40 years.",
    image: "https://images.unsplash.com/photo-1510627489930-0c1b0bfb6785?w=600&q=80",
  },
  {
    name: "Willamette Heritage Farms",
    location: "Oregon",
    specialty: "Mustard Seeds, Berries",
    description:
      "Preserving heirloom seed varieties and practicing regenerative agriculture on 200 acres of Pacific Northwest farmland.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
  },
  {
    name: "Northern Plains Grain Collective",
    location: "North Dakota & Montana",
    specialty: "Heritage Grains",
    description:
      "A cooperative of small farms growing ancient and heritage grain varieties, stone-milling them to preserve nutrition.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80",
  },
];

const principles = [
  {
    icon: Leaf,
    title: "Regenerative First",
    description:
      "We only partner with farms practicing regenerative agriculture — methods that improve soil health and sequester carbon with each growing season.",
  },
  {
    icon: Users,
    title: "Fair Relationships",
    description:
      "We pay farmers fairly and build long-term partnerships. No extractive contracts, no race to the bottom on pricing.",
  },
  {
    icon: MapPin,
    title: "Full Traceability",
    description:
      "Every product can be traced to its origin farm. We visit our partners regularly and know the land personally.",
  },
  {
    icon: Award,
    title: "Beyond Certified",
    description:
      "Organic certification is our baseline, not our goal. Many partners exceed USDA organic standards significantly.",
  },
];

export default function SourcingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80"
            alt="Aerial view of organic farmland"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-black/70 to-forest-black/50" />
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="max-w-2xl"
          >
            <p className="overline text-aged-brass mb-6">Sourcing</p>
            <h1 className="heading-hero text-raw-linen mb-6">
              We Know Where It Grows
            </h1>
            <p className="body-large text-raw-linen/80">
              Every ingredient in our products comes from farmers we know personally.
              We visit their land. We understand their practices. We pay them fairly.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Principles */}
      <Section className="bg-raw-linen">
        <Container>
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-16">
            <p className="overline text-living-green mb-4">Our Standards</p>
            <h2 className="heading-2 text-forest-black">
              Sourcing with Intention
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {principles.map((principle) => (
              <motion.div
                key={principle.title}
                variants={staggerItem}
                className="text-center p-6"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-living-green/10 text-living-green mb-5">
                  <principle.icon size={28} />
                </div>
                <h3 className="heading-4 text-forest-black mb-3">
                  {principle.title}
                </h3>
                <p className="text-sage text-sm leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Partner Farms */}
      <Section className="bg-warm-stone">
        <Container>
          <motion.div {...fadeUp} className="mb-16">
            <p className="overline text-living-green mb-4">Our Partners</p>
            <h2 className="heading-2 text-forest-black">
              The Farms Behind Our Food
            </h2>
          </motion.div>

          <div className="space-y-16">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                    <Image
                      src={partner.image}
                      alt={partner.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-2 text-sage mb-3">
                    <MapPin size={16} />
                    <span className="text-sm">{partner.location}</span>
                  </div>
                  <h3 className="heading-3 text-forest-black mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-living-green text-sm mb-4">
                    {partner.specialty}
                  </p>
                  <p className="text-sage leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Map Section */}
      <Section className="bg-deep-moss">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <p className="overline text-aged-brass mb-4">From Coast to Coast</p>
              <h2 className="heading-2 text-raw-linen mb-6">
                A Network Built on Trust
              </h2>
              <p className="body-large text-raw-linen/70 mb-6">
                Our partner farms span from the Pacific Northwest to the Blue Ridge
                Mountains. What unites them is not geography, but philosophy.
              </p>
              <p className="text-raw-linen/60 mb-8">
                Each farm in our network has demonstrated a commitment to regenerative
                practices, fair labor, and exceptional quality. Many have been farming
                organically for generations — long before it was fashionable.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-4xl font-serif text-aged-brass mb-2">12</p>
                  <p className="text-sm text-raw-linen/60">Partner Farms</p>
                </div>
                <div>
                  <p className="text-4xl font-serif text-aged-brass mb-2">8</p>
                  <p className="text-sm text-raw-linen/60">States Represented</p>
                </div>
                <div>
                  <p className="text-4xl font-serif text-aged-brass mb-2">40+</p>
                  <p className="text-sm text-raw-linen/60">Years Average Experience</p>
                </div>
                <div>
                  <p className="text-4xl font-serif text-aged-brass mb-2">100%</p>
                  <p className="text-sm text-raw-linen/60">Certified Organic</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-lg overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80"
                alt="Aerial view of American farmland"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-moss/50 to-transparent" />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-living-green">
        <Container>
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <h2 className="heading-2 text-raw-linen mb-6">
              Questions About Our Sourcing?
            </h2>
            <p className="body-large text-raw-linen/80 mb-8">
              We believe in transparency. If you want to know more about where
              a specific product comes from, just ask.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-aged-brass text-forest-black font-medium rounded hover:bg-aged-brass/90 transition-colors group"
            >
              Get in Touch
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
