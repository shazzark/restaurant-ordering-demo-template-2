import { Hero } from "@/src/components/sections/Hero";
import { PopularMenu } from "@/src/components/sections/PopularMenu";
import { SpecialOffers } from "@/src/components/sections/SpecialOffers";
import { WhyChooseUs } from "@/src/components/sections/WhyChooseUs";
import { Testimonials } from "@/src/components/sections/Testimonials";
import { CTA } from "@/src/components/sections/CTA";
import { Contact } from "@/src/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <PopularMenu />
      <SpecialOffers />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}
