"use client";

import { restaurantInfo } from "@/src/config/restaurant";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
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
              GET IN TOUCH
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Contact Prime Bites
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions? We&apos;d love to hear from you. Reach out
              anytime!
            </p>
          </motion.div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
              <MapPin className="text-primary" size={24} />
            </div>
            <h3 className="font-bold text-foreground mb-2">Address</h3>
            <p className="text-muted-foreground">{restaurantInfo.address}</p>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
              <Phone className="text-primary" size={24} />
            </div>
            <h3 className="font-bold text-foreground mb-2">Phone</h3>
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="text-primary hover:underline"
            >
              {restaurantInfo.phone}
            </a>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
              <Mail className="text-primary" size={24} />
            </div>
            <h3 className="font-bold text-foreground mb-2">Email</h3>
            <a
              href={`mailto:${restaurantInfo.email}`}
              className="text-primary hover:underline"
            >
              {restaurantInfo.email}
            </a>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
              <Clock className="text-primary" size={24} />
            </div>
            <h3 className="font-bold text-foreground mb-2">Hours</h3>
            <div className="text-muted-foreground text-sm">
              <p>Weekdays: {restaurantInfo.hours.weekdays}</p>
              <p>Weekends: {restaurantInfo.hours.weekends}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
