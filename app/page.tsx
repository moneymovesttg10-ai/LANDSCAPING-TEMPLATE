import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import TrustBar from "@/components/trust-bar";
import Services from "@/components/services";
import WhyChooseUs from "@/components/why-choose-us";
import Process from "@/components/process";
import Gallery from "@/components/gallery";
import BeforeAfter from "@/components/before-after";
import ServiceAreas from "@/components/service-areas";
import Testimonials from "@/components/testimonials";
import LeadForm from "@/components/lead-form";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";
import FaqWidget from "@/components/faq-widget";
import MobileCTA from "@/components/mobile-cta";

export default function HomePage() {
  return (
    <>
      {/* Bottom padding on mobile so sticky bar doesn't overlap the last section */}
      <main className="pb-[72px] lg:pb-0">
        <Navbar />
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <Process />
        <Gallery />
        <BeforeAfter />
        <ServiceAreas />
        <Testimonials />
        <LeadForm />
        <FinalCTA />
        <Footer />
      </main>
      <FaqWidget />
      <MobileCTA />
    </>
  );
}
