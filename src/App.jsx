import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-beige font-sans">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
