import { AboutIntro } from "@/components/home/about-intro";
import { CaseStudiesTeaser } from "@/components/home/case-studies-teaser";
import { ContactTeaser } from "@/components/home/contact-teaser";
import { CtaBanner } from "@/components/home/cta-banner";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { PortfolioSelected } from "@/components/home/portfolio-selected";
import { Process } from "@/components/home/process";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { Showreel } from "@/components/home/showreel";
import { TechStack } from "@/components/home/tech-stack";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Showreel />
      <AboutIntro />
      <ServicesShowcase />
      <PortfolioSelected />
      <Process />
      <CaseStudiesTeaser />
      <TechStack />
      <Testimonials />
      <Faq />
      <CtaBanner />
      <ContactTeaser />
    </>
  );
}
