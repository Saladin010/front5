import { MotionConfig } from 'framer-motion';
import { BuyNowSection } from './components/sections/BuyNowSection';
import { EditorialImagesSection } from './components/sections/EditorialImagesSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { FloatingShopBar } from './components/sections/FloatingShopBar';
import { FooterSection } from './components/sections/FooterSection';
import { HeroContent } from './components/sections/HeroContent';
import { HeroVideo } from './components/sections/HeroVideo';
import { HighlightsSection } from './components/sections/HighlightsSection';
import { MoraeSoundSection } from './components/sections/MoraeSoundSection';
import { Navbar } from './components/sections/Navbar';
import { TechnicalSpecsModal } from './components/sections/TechnicalSpecsModal';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { VideoSection } from './components/sections/VideoSection';
import { StoreProvider } from './context/StoreContext';
import { LenisProvider } from './motion';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <StoreProvider>
          <Navbar />
          <HeroVideo />
          <main className="relative z-hero-text min-h-screen text-ink-secondary">
            <HeroContent />
            <HighlightsSection />
            <MoraeSoundSection />
            <EditorialImagesSection />
            <FeaturesSection />
            <VideoSection />
            <TestimonialsSection />
            <BuyNowSection />
          </main>
          <FooterSection />
          <FloatingShopBar />
          <TechnicalSpecsModal />
        </StoreProvider>
      </LenisProvider>
    </MotionConfig>
  );
}

export default App;
