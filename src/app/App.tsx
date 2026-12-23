import { BrowserRouter, Route, Routes } from "react-router";
import { Footer } from "./components/landing";
import { Header } from "./components/Header";
import { AnalyticsConsentBanner } from "./components/AnalyticsConsent";
import { PromoBar } from "./components/landing/PromoBar";
import { RouteEffects } from "./components/RouteEffects";
import { HomePage } from "./pages/HomePage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProductsPage } from "./pages/ProductsPage";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <div className="fantasy-page">
        <RouteEffects />
        <PromoBar />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/productos" element={<ProductsPage />} />
            <Route path="/como-funciona" element={<HowItWorksPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <AnalyticsConsentBanner />
      </div>
    </BrowserRouter>
  );
}
