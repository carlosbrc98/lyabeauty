import { BookingSection } from './BookingSection';
import { FloatingBooking } from './FloatingBooking';
import { Footer } from './Footer';
import { GallerySection } from './GallerySection';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { useReveal } from './hooks';
import { IntroSection } from './IntroSection';
import { ReviewsSection } from './ReviewsSection';
import { ServicesSection } from './ServicesSection';

function App() {
  useReveal();

  return (
    <main className="site-shell">
      <Header />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <GallerySection />
      <ReviewsSection />
      <BookingSection />
      <Footer />
      <FloatingBooking />
    </main>
  );
}

export default App;
