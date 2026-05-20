"use client";

import { SpecialOffer } from "@/src/types";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

interface OfferCardProps {
  offer: SpecialOffer;
  index?: number;
}

export function OfferCard({ offer, index = 0 }: OfferCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <div className="relative h-64 rounded-lg overflow-hidden group">
        <Image
          src={offer.image}
          alt={offer.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4 text-white">
          <h3 className="text-xl font-bold mb-1">{offer.title}</h3>
          <p className="text-sm text-gray-200 mb-4">{offer.description}</p>

          {offer.discount > 0 && (
            <div className="inline-block bg-primary text-white px-3 py-1 rounded-lg font-bold text-sm mb-3 w-fit">
              Save {offer.discount}%
            </div>
          )}

          <Button variant="secondary" size="sm" className="w-full">
            {offer.code ? `Use Code: ${offer.code}` : "Learn More"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
