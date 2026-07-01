// app/page.tsx
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import TrustBar from "@/components/trust-bar";
import Services from "@/components/services";
import WhyChooseUs from "@/components/why-choose-us";
import Gallery from "@/components/gallery";
import BeforeAfter from "@/components/before-after";
import ServiceAreas from "@/components/service-areas";
import Testimonials from "@/components/testimonials";
import LeadForm from "@/components/lead-form";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";
import FaqWidget from "@/components/faq-widget";
import MobileCTA from "@/components/mobile-cta";

interface PageProps {
  searchParams: Promise<{ name?: string; phone?: string; city?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  // 1. Instantly extract the parameters from the URL safely on the server
  const params = await searchParams;

  // 2. Set up your default fallbacks (what shows if the link is just a regular link)
  const businessName = params.name || "Premium Auto Detailing";
  const phone = params.phone || "(555) 0199";
  const city = params.city || "Your Local Area";

  return (
    <>
      {/* Bottom padding on mobile so sticky bar doesn't overlap the last section */}
      <main className="pb-[72px] lg:pb-0">
        {/* 3. Passing the dynamic data down as props to the components */}
        <Navbar businessName={businessName} phone={phone} />
        
        <Hero businessName={businessName} city={city} />
        
        <TrustBar />
        
        <Services city={city} />
        
        <WhyChooseUs />
        
        <Gallery />
        
        <BeforeAfter />
        
        <ServiceAreas currentCity={city} />
        
        <Testimonials businessName={businessName} />
        
        <LeadForm businessName={businessName} />
        
        <FinalCTA businessName={businessName} phone={phone} />
        
        <Footer businessName={businessName} phone={phone} />
      </main>
      
      <FaqWidget businessName={businessName} />
      
      <MobileCTA phone={phone} />
    </>
  );
}