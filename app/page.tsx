import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import BrandMarquee from "@/components/sections/BrandMarquee";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import WhyDominareSection from "@/components/sections/WhyDominareSection";
import ProductsSection from "@/components/sections/ProductsSection";
import TechStackSection from "@/components/sections/TechStackSection";
// import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ClientsSection from "@/components/sections/ClientsSection";
import Preloader from "@/components/ui/Preloader";
import { WhatsAppFloat } from "@/components/ui/WhatsApp";
import DemoRequestModal from "@/components/ui/DemoRequest";
import CareersSection from "@/components/sections/CareersSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <Preloader />
      <Navbar />
      <HeroSection />
      <BrandMarquee />
      <AboutSection />
      <ServicesSection />
      {/* <IndustriesSection /> */}
      <WhyDominareSection />
      <ProductsSection />
      <TechStackSection />
      {/* <TestimonialsSection /> */}
      <ClientsSection />
      {/* <CareersSection /> */}
      <ContactSection />
      <Footer />
      <WhatsAppFloat />
      <DemoRequestModal />
    </main>
  );
}
