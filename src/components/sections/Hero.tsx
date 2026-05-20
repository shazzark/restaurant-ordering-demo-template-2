"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6">
            Taste the Prime
            <span className="text-primary block mt-2">Flavor Experience</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          Experience culinary excellence with every bite. From gourmet burgers
          to authentic jollof rice, we bring world-class flavors to your table.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/menu">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-accent text-white gap-2"
            >
              Order Now
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="/menu">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10"
            >
              Explore Menu
            </Button>
          </Link>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex flex-col sm:flex-row gap-8 justify-center items-center text-center sm:text-left"
        >
          <div>
            <p className="text-2xl font-bold text-primary">2000+</p>
            <p className="text-muted-foreground">Happy Customers</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-border" />
          <div>
            <p className="text-2xl font-bold text-primary">30 min</p>
            <p className="text-muted-foreground">Average Delivery</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-border" />
          <div>
            <p className="text-2xl font-bold text-primary">4.8★</p>
            <p className="text-muted-foreground">Average Rating</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
