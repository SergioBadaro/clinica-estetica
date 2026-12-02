import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Procedures } from './components/Procedures';
import { Pricing } from './components/Pricing';
import { ManifestoBanner } from './components/ManifestoBanner';
import { BookingSection } from './components/BookingSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { PRICE_ITEMS } from './data/clinicData';

export function App() {
  const [selectedService, setSelectedService] = useState<string>(PRICE_ITEMS[0].selectLabel);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Procedures />
        <Pricing onSelectService={setSelectedService} />
        <ManifestoBanner />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
