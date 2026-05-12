import Hero from "@/components/Hero";
import BrowseMenu from "@/components/BrowseMenu";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import DeliverySection from "@/components/DeliverySection";
import Testimonials from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";

export default function Home() {
  return (
    <>
      <Hero />
      <BrowseMenu />
      <AboutSection />
      <ServicesSection />
      <DeliverySection />
      <Testimonials />
      <BlogSection />
    </>
  );
}
