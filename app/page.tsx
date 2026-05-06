import { Airlines } from "@/components/sections/airlines";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Destinations } from "@/components/sections/destinations";
import { Experience } from "@/components/sections/experience";
import { FeaturedTours } from "@/components/sections/featured-tours";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Destinations />
      <Airlines />
      <FeaturedTours />
      <WhyChooseUs />
      <Experience />
      <Testimonials />
      <Gallery />
      <CtaBanner />
      <Footer />
    </main>
  );
}
