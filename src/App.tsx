import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Hero from './components/Hero';
import About from './components/About';
import VisionMission from './components/VisionMission';
import Services from './components/Services';
import Products from './components/Products';
import LocalProducts from './components/LocalProducts';
import WhyUs from './components/WhyUs';
import Projects from './components/Projects';
import Presence from './components/Presence';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-surface">
        <Navbar />
        <main>
          <Hero />
          <About />
          <VisionMission />
          <Services />
          <Products />
          <LocalProducts />
          <WhyUs />
          <Projects />
          <Presence />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
}
