import { HeroSection } from "@/components/layout/hero-section";
import { HowItWorks } from "@/components/layout/how-it-works";
import { FeaturesSection } from "@/components/layout/features-section";
import { Testimonials } from "@/components/layout/testimonials";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <HeroSection />
      <HowItWorks />
      <FeaturesSection />
      <Testimonials />
      <Footer />
    </main>
  );
}
