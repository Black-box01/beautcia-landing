import {
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  TestimonialMarquee,
  FAQSection,
  CTASection,
  Footer,
} from '@/components';

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* <div className="h-[34px] md:h-[68px]" /> */}
      <CTASection />
      {/* <div className="h-[34px] md:h-[68px]" /> */}
      <FeaturesSection />
      {/* <div className="h-[34px] md:h-[68px]" /> */}
      <HowItWorksSection />
      {/* <div className="h-[34px] md:h-[68px]" /> */}
      <TestimonialMarquee />
      {/* <div className="h-[34px] md:h-[68px]" /> */}
      <FAQSection />
      {/* <div className="h-[34px] md:h-[68px]" /> */}
      <Footer />
    </>
  );
}
