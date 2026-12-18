import { Hero } from "@/components/landing/Hero";
import { Pillars } from "@/components/landing/Pillars";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PacksPreview } from "@/components/landing/PacksPreview";
import { DiagnosticTeaser } from "@/components/landing/DiagnosticTeaser";
import { WhyUs } from "@/components/landing/WhyUs";
import { FAQ } from "@/components/landing/FAQ";
import { CTAFinal } from "@/components/landing/CTAFinal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <HowItWorks />
      <PacksPreview />
      <DiagnosticTeaser />
      <WhyUs />
      <FAQ />
      <CTAFinal previous="sable" />
    </>
  );
}
