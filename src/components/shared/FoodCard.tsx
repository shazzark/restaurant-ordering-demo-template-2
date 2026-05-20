"use client";

import { MenuItem } from "@/src/types";
import { useCartStore } from "@/src/store/cartStore";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";
import { useState } from "react";

interface FoodCardProps {
  item: MenuItem;
  index?: number;
}

export function FoodCard({ item, index = 0 }: FoodCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(item, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <div
        className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden bg-muted">
          <motion.div
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>

          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-sm font-semibold flex items-center gap-1">
            <Star size={14} className="fill-current" />
            {item.rating}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-foreground text-lg mb-1">
            {item.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-3 flex-1">
            {item.description}
          </p>

          {/* Reviews */}
          <p className="text-xs text-muted-foreground mb-4">
            {item.reviews.toLocaleString()} reviews
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <span className="text-primary font-bold text-lg">
              ${item.price.toFixed(2)}
            </span>
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="gap-1 bg-primary hover:bg-accent text-white"
            >
              <ShoppingCart size={16} />
              Add
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
