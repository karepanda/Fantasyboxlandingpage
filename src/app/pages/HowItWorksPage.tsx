import { CtaSection, FaqSection, HowItWorksSection, ShippingSection } from "../components/landing";

export function HowItWorksPage() {
  return (
    <>
      <HowItWorksSection titleAs="h1" />
      <ShippingSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
