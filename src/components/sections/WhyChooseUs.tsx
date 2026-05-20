"use client";

import { motion } from "framer-motion";
import { Clock, Leaf, TrendingUp, Users } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Average delivery time of just 30 minutes to your doorstep",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source premium ingredients daily from trusted suppliers",
  },
  {
    icon: TrendingUp,
    title: "Best Quality",
    description: "Consistent quality in every meal, every single time",
  },
  {
    icon: Users,
    title: "Expert Chefs",
    description:
      "Prepared by experienced chefs with years of culinary expertise",
  },
];

export function WhyChooseUs() {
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
              WHY CHOOSE US
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              What Makes Prime Bites Special
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We&apos;re committed to delivering the best culinary experience
              with exceptional service
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
