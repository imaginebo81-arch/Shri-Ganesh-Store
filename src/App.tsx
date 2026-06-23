/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from "./components/Header";
import { FarmHero } from "./components/FarmHero";
import { PromoBanners } from "./components/PromoBanners";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { OfferBanners } from "./components/OfferBanners";
import { Solar } from "./components/Solar";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { HowItWorks } from "./components/HowItWorks";
import { Testimonials } from "./components/Testimonial";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-[#333] font-sans antialiased min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <FarmHero />
        <PromoBanners />
        <FeaturedProducts />
        <OfferBanners />
        <Solar />
        <WhyChooseUs />
        <HowItWorks />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
