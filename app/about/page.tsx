import { Metadata } from "next";
import { motion } from "framer-motion";
import { WhyChooseUs } from "@/src/components/sections/WhyChooseUs";
import { Testimonials } from "@/src/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "About Prime Bites - Our Story",
  description:
    "Learn about Prime Bites and our commitment to culinary excellence and customer satisfaction.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary to-accent text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-xl text-white/90">
            Passion for food, commitment to excellence, and dedication to
            customer satisfaction
          </p>
        </div>
      </div>

      {/* About Content */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Mission */}
          <section className="mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Prime Bites, we believe that exceptional food should be
              accessible to everyone. Our mission is to deliver
              restaurant-quality meals right to your doorstep, ensuring that
              every customer experiences the pinnacle of culinary excellence.
              We&apos;re committed to using only the finest ingredients,
              employing skilled chefs, and providing outstanding service with
              every order.
            </p>
          </section>

          {/* Values */}
          <section className="mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-bold text-primary mb-3">Quality</h3>
                <p className="text-muted-foreground">
                  We source premium ingredients daily and maintain strict
                  quality standards in every aspect of our operations.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  Excellence
                </h3>
                <p className="text-muted-foreground">
                  Our experienced chefs bring passion and expertise to every
                  dish, ensuring consistency and taste.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-3">Service</h3>
                <p className="text-muted-foreground">
                  Customer satisfaction is our priority. We&apos;re dedicated to
                  fast delivery and exceptional customer support.
                </p>
              </div>
            </div>
          </section>

          {/* Journey */}
          <section className="mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Founded in 2022, Prime Bites started with a simple vision: to
              bring world-class culinary experiences to more people. What began
              as a small operation with a dedicated team has grown into a
              thriving food delivery service serving thousands of satisfied
              customers.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, we&apos;re proud to offer a diverse menu featuring burgers,
              pizza, authentic jollof rice, shawarma, and much more. Every dish
              is crafted with care, and every order is handled with precision to
              ensure you receive exactly what you ordered, when you expect it.
            </p>
          </section>

          {/* Numbers */}
          <section className="bg-secondary/10 rounded-lg p-8 mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
              By The Numbers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-primary mb-2">2000+</p>
                <p className="text-muted-foreground">Happy Customers</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">50+</p>
                <p className="text-muted-foreground">Menu Items</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">30 min</p>
                <p className="text-muted-foreground">Avg Delivery</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">4.8★</p>
                <p className="text-muted-foreground">Average Rating</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Sections */}
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
}
