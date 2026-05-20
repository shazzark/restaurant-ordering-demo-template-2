"use client";

import { menuItems } from "@/src/config/restaurant";
import { FoodCard } from "@/src/components/shared/FoodCard";
import { motion } from "framer-motion";

export function PopularMenu() {
  // Get the top rated items
  const popularItems = menuItems
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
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
              FEATURED ITEMS
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Our Most Popular Dishes
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Customer favorites that keep them coming back for more. Tried,
              tested, and loved.
            </p>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularItems.map((item, index) => (
            <FoodCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
