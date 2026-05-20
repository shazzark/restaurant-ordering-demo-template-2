"use client";

import { specialOffers } from "@/src/config/restaurant";
import { OfferCard } from "@/src/components/shared/OfferCard";
import { motion } from "framer-motion";

export function SpecialOffers() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold text-sm mb-2">
              LIMITED TIME
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Special Offers For You
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Exclusive deals and discounts that you won&apos;t want to miss.
              Available for a limited time only.
            </p>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specialOffers.map((offer, index) => (
            <OfferCard key={offer.id} offer={offer} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
