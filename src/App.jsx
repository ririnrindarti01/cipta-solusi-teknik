// src/App.jsx
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ServicesSection } from "./components/ServicesSection";
import { AboutSection } from "./components/AboutSection";
import { ContactLocationSection } from "./components/ContactLocationSection";
import { Footer } from "./components/Footer";
import { MobileStickyCta } from "./components/MobileStickyCta";

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ServicesSection />
        <AboutSection />
        <ContactLocationSection />
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  );
}