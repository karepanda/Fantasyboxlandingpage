import {
  AestheticSection,
  CtaSection,
  EmotionalSection,
  HeroSection,
  ProductsSection,
  WhatsInsideSection,
} from "../components/landing";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <AestheticSection />
      <WhatsInsideSection />
      <EmotionalSection />
      <CtaSection />
    </>
  );
}
