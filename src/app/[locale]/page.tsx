import { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PortfolioShowcase } from "@/components/home/PortfolioShowcase";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Digital Services - Transform Your Digital Presence",
  description:
    "Professional web design, development, and digital marketing services. We help businesses succeed in the digital world.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseUs />
      <PortfolioShowcase />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
