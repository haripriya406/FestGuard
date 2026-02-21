import { useState } from 'react';
import WelcomePopup from './components/WelcomePopup';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SafetySection from './components/SafetySection';
import HeritageSection from './components/HeritageSection';
import EcoSection from './components/EcoSection';
import Footer from './components/Footer';

export default function App() {
  const [showPopup, setShowPopup] = useState(true);

  return (
    <>
      {showPopup && <WelcomePopup onClose={() => setShowPopup(false)} />}
      <Navbar />
      <main>
        <HeroSection />
        <SafetySection />
        <HeritageSection />
        <EcoSection />
      </main>
      <Footer />
    </>
  );
}
