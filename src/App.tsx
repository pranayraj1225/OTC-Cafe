import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfoBar } from './components/InfoBar';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { MenuPreview } from './components/MenuPreview';
import { FeaturedFood } from './components/FeaturedFood';
import { Ambience } from './components/Ambience';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { ReviewHighlight } from './components/ReviewHighlight';
import { Reservation } from './components/Reservation';
import { OrderOnline } from './components/OrderOnline';
import { Instagram } from './components/Instagram';
import { Location } from './components/Location';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-cream font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <InfoBar />
        <About />
        <Experience />
        <MenuPreview />
        <FeaturedFood />
        <Ambience />
        <Gallery />
        <Reviews />
        <ReviewHighlight />
        <Reservation />
        <OrderOnline />
        <Instagram />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
