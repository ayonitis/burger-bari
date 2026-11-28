import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { BestSellers } from "@/components/sections/best-sellers";
import { Hero } from "@/components/sections/hero";
import { Location } from "@/components/sections/location";
import { MenuSection } from "@/components/sections/menu-section";
import { Offers } from "@/components/sections/offers";
import { Reviews } from "@/components/sections/reviews";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Offers />
        <BestSellers />
        <Reviews />
        <MenuSection />
        <About />
        <Location />
      </main>
      <Footer />
    </>
  );
}
