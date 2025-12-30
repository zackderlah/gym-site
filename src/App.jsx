import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import GymGallery from './components/GymGallery';
import Schedule from './components/Schedule';
import Pricing from './components/Pricing';
import Stats from './components/Stats';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

function App() {
  return (
    <div className="min-h-screen">
      <Cursor />
      <Navbar />
      <Hero />
      <BentoGrid />
      <GymGallery />
      <Schedule />
      <Pricing />
      <Stats />
      <Footer />
    </div>
  );
}

export default App;

