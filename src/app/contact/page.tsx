"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { fadeUp, ease } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmitted(true);
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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
            <p className="overline text-living-green mb-4">Contact</p>
            <h1 className="heading-1 text-forest-black mb-6">
              Start a Start a Conversation
            </h1>
            <p className="body-large text-sage">
              Whether you have questions about our products, want to learn more about
              our sourcing, or just want to say hello — we would love to hear from you.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Content */}
      <Section className="bg-warm-stone">
        <Container>
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <motion.div {...fadeUp} className="lg:col-span-2">
              <h2 className="heading-3 text-forest-black mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-living-green/10 flex items-center justify-center text-living-green">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-sage mb-1">Email</p>
                    <a
                      href="mailto:hello@verdaorganic.com"
                      className="text-forest-black hover:text-living-green transition-colors"
                    >
                      hello@verdaorganic.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-living-green/10 flex items-center justify-center text-living-green">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-sage mb-1">Phone</p>
                    <a
                      href="tel:+18005551234"
                      className="text-forest-black hover:text-living-green transition-colors"
                    >
                      (800) 555-1234
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-living-green/10 flex items-center justify-center text-living-green">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-sage mb-1">Address</p>
                    <p className="text-forest-black">
                      142 Oak Valley Road
                      <br />
                      Charlottesville, VA 22901
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-living-green/10 flex items-center justify-center text-living-green">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-sage mb-1">Hours</p>
                    <p className="text-forest-black">
                      Monday – Friday: 9am – 5pm EST
                      <br />
                      <span className="text-sage">Weekend: Closed</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80"
                    alt="Verda Organic farm"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <div className="bg-raw-linen rounded-lg p-8 lg:p-12">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-living-green/10 flex items-center justify-center mx-auto mb-6">
                      <Send size={28} className="text-living-green" />
                    </div>
                    <h3 className="heading-3 text-forest-black mb-4">
                      Message Sent
                    </h3>
                    <p className="text-sage max-w-md mx-auto">
                      Thank you for reaching out. We typically respond within one
                      business day.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="heading-3 text-forest-black mb-2">
                      Send a Message
                    </h2>
                    <p className="text-sage mb-8">
                      Fill out the form below and we will get back to you shortly.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-forest-black mb-2"
                          >
                            Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-warm-stone border border-clay rounded focus:outline-none focus:border-living-green transition-colors"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-forest-black mb-2"
                          >
                            Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formState.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-warm-stone border border-clay rounded focus:outline-none focus:border-living-green transition-colors"
                            placeholder="you@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-sm font-medium text-forest-black mb-2"
                        >
                          Subject
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formState.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-warm-stone border border-clay rounded focus:outline-none focus:border-living-green transition-colors"
                        >
                          <option value="">Select a topic</option>
                          <option value="products">Product Questions</option>
                          <option value="orders">Order Support</option>
                          <option value="sourcing">Sourcing Inquiries</option>
                          <option value="wholesale">Wholesale Partnerships</option>
                          <option value="press">Press & Media</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-forest-black mb-2"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="w-full px-4 py-3 bg-warm-stone border border-clay rounded focus:outline-none focus:border-living-green transition-colors resize-none"
                          placeholder="How can we help?"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={cn(
                          "w-full sm:w-auto px-8 py-4 bg-forest-black text-raw-linen font-medium rounded transition-all",
                          isSubmitting
                            ? "opacity-70 cursor-not-allowed"
                            : "hover:bg-deep-moss"
                        )}
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* FAQ Teaser */}
      <Section className="bg-raw-linen">
        <Container>
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <h2 className="heading-2 text-forest-black mb-6">
              Common Questions
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: "Do you ship internationally?",
                  a: "Currently, we ship within the continental United States. We're working on expanding our shipping options.",
                },
                {
                  q: "What is your return policy?",
                  a: "We offer a 30-day satisfaction guarantee. If you're not happy with your purchase, contact us for a full refund.",
                },
                {
                  q: "Do you offer wholesale pricing?",
                  a: "Yes, we partner with select retailers and restaurants who share our values. Use the form above to inquire.",
                },
              ].map((item) => (
                <div
                  key={item.q}
                  className="p-6 bg-warm-stone rounded-lg"
                >
                  <h3 className="font-medium text-forest-black mb-2">{item.q}</h3>
                  <p className="text-sage text-sm">{item.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
