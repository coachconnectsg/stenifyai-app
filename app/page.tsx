import { Hero } from "@/landing-page/components/landing/Hero";
import { Problem } from "@/landing-page/components/landing/Problem";
import { HowItWorks } from "@/landing-page/components/landing/HowItWorks";
import { Demo } from "@/landing-page/components/landing/Demo";
import { Features } from "@/landing-page/components/landing/Features";
import { Pricing } from "@/landing-page/components/landing/Pricing";
import { Comparison } from "@/landing-page/components/landing/Comparison";
import { Testimonials } from "@/landing-page/components/landing/Testimonials";
import { CTA } from "@/landing-page/components/landing/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Demo />
      <Features />
      <Pricing />
      <Comparison />
      <Testimonials />
      <CTA />
    </>
  );
}
