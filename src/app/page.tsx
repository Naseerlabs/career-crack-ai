import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { RolesStrip } from "@/components/landing/roles-strip";
import { HowItWorks } from "@/components/landing/how-it-works";
import { WhySection } from "@/components/landing/why-section";
import { ProductPreviewSection } from "@/components/landing/product-preview-section";
import { EarlyAccess } from "@/components/landing/early-access";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <RolesStrip />
        <HowItWorks />
        <WhySection />
        <ProductPreviewSection />
        <EarlyAccess />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
