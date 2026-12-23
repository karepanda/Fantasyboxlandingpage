import {
  CtaSection,
  EmotionalSection,
  HeroSection,
  WhatsInsideSection,
} from "../components/landing";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <WhatsInsideSection />
      <EmotionalSection />
      <CtaSection />
    </>
  );
}
