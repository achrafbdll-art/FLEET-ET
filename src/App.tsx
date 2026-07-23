import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Solutions from './components/Solutions';
import Sectors from './components/Sectors';
import About from './components/About';
import Testimonials from './components/Testimonials';
import QuoteRequest from './components/QuoteRequest';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import officeBuildingImg from './assets/images/office_building_maarif_1784664477197.jpg';
import { Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck, Compass, CheckCircle2, Building, Eye } from 'lucide-react';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [preSelectedSolution, setPreSelectedSolution] = useState('');
  const [activeSection, setActiveSection] = useState('accueil');

  // Schema.org Structured Data
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Efficient Technology",
      "alternateName": "ET.ma",
      "url": "https://et.ma",
      "logo": "https://et.ma/wp-content/uploads/2025/09/efficient-technology-logo.png",
      "image": "https://et.ma/wp-content/uploads/2025/09/ET-RACM-scaled.jpg",
      "description": "Leader de la télématique embarquée, gestion intelligente de flotte de véhicules et sécurité routière au Maroc depuis 2007. Solutions de géolocalisation haute précision et d'éco-conduite.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "5ème étage, 8 Bd Al Massira Al Khadra",
        "addressLocality": "Casablanca",
        "postalCode": "20100",
        "addressCountry": "MA"
      },
      "telephone": "+212-646-182631",
      "faxNumber": "+212-522-305529",
      "email": "contact@et.ma",
      "priceRange": "$$$",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "08:30",
          "closes": "18:30"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Saturday",
          "opens": "09:00",
          "closes": "13:00"
        }
      ]
    };

    const scriptId = 'et-schema-ld';
    let existingScript = document.getElementById(scriptId);
    if (!existingScript) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schemaData);
      document.head.appendChild(script);
    }

    return () => {
      const addedScript = document.getElementById(scriptId);
      if (addedScript) {
        document.head.removeChild(addedScript);
      }
    };
  }, []);

  // ScrollSpy to track current active section
  useEffect(() => {
    const sections = ['accueil', 'services', 'solutions', 'secteurs', 'about', 'racm', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenQuoteWithSolution = (solutionName: string) => {
    setPreSelectedSolution(solutionName);
    setIsQuoteOpen(true);
  };

  const handleOpenGeneralQuote = () => {
    setPreSelectedSolution('');
    setIsQuoteOpen(true);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#10241C] flex flex-col selection:bg-[#C5A880] selection:text-white">
      {/* Navbar Navigation */}
      <Navbar onOpenQuote={handleOpenGeneralQuote} activeSection={activeSection} />

      {/* Main Content Layout */}
      <main className="flex-grow">
        
        {/* 1. Hero Section */}
        <Hero
          onOpenQuote={handleOpenGeneralQuote}
          onExploreSolutions={() => handleScrollToSection('#solutions')}
        />

        {/* 2. Services Grid */}
        <Services onOpenQuote={handleOpenGeneralQuote} />

        {/* 3. Sectors detailed showcase */}
        <Sectors />

        {/* 4. Solutions pricing tiers */}
        <Solutions onSelectSolution={handleOpenQuoteWithSolution} />

        {/* 5. About history timeline and RACM */}
        <About />

        {/* 6. Testimonials Slider */}
        <Testimonials />

        {/* 7. Detailed Contact Section with Interactive Elements */}
        <section id="contact" className="py-24 bg-[#FAF8F5] text-[#0C4A6E] border-t border-sky-100 relative overflow-hidden">
          
          {/* Moroccan Zellij Geometric Lattice Pattern Background */}
          <div className="absolute inset-0 pointer-events-none opacity-20 z-0 overflow-hidden">
            <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="zellij-grid-contact" width="120" height="80" patternUnits="userSpaceOnUse">
                  <path
                    d="M0 0 H120 M0 20 H120 M0 40 H120 M0 60 H120 M0 80 H120
                       M0 0 V80 M20 0 V80 M40 0 V80 M60 0 V80 M80 0 V80 M100 0 V80 M120 0 V80"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="1"
                  />
                  <rect x="5" y="5" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="25" y="25" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="45" y="5" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="65" y="25" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="85" y="5" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="105" y="25" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />

                  <rect x="25" y="5" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="65" y="5" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="105" y="5" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />

                  <rect x="5" y="45" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="25" y="65" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="45" y="45" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="65" y="65" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="85" y="45" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="105" y="65" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
                </pattern>

                <linearGradient id="zellij-fade-contact" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                </linearGradient>

                <mask id="zellij-mask-contact">
                  <rect width="100%" height="100%" fill="url(#zellij-fade-contact)" />
                </mask>
              </defs>

              <rect width="100%" height="100%" fill="url(#zellij-grid-contact)" mask="url(#zellij-mask-contact)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Contact Information Cards */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-[0.25em] text-[#0284C7] uppercase block mb-3 font-bold">
                    BUREAUX EXÉCUTIFS
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif text-[#0C4A6E] tracking-tight mb-6 leading-tight">
                    Prenons contact
                  </h2>
                  <p className="text-xs sm:text-sm text-[#0C4A6E]/80 leading-relaxed font-light mb-8">
                    Vous avez une flotte à optimiser, des obligations de sécurité ou un projet réglementaire au Maroc ? Nos ingénieurs sont à votre entière disposition pour une étude de faisabilité technique gratuite.
                  </p>

                  <div className="space-y-4">
                    {/* Item 1: Phone */}
                    <motion.div 
                      whileHover={{ scale: 1.015, rotate: 0.8, y: -2 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className="flex gap-4 p-4 bg-[#E0F2FE] border border-sky-200/80 rounded-2xl shadow-sm hover:shadow-xl hover:border-sky-300 transition-shadow cursor-pointer group"
                    >
                      <div className="p-3 bg-[#0284C7] text-white rounded-xl h-fit shrink-0 group-hover:scale-110 transition-transform">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase block mb-0.5 font-bold">Téléphone Direct</span>
                        <a id="contact-phone-link" href="tel:+212646182631" className="text-xs sm:text-sm font-bold text-[#0C4A6E] hover:text-[#0284C7] transition-colors block">
                          +212 646-182631
                        </a>
                        <span className="text-[11px] text-[#0C4A6E]/70 block mt-0.5">Lundi - Vendredi: 08:30 - 18:30</span>
                      </div>
                    </motion.div>

                    {/* Item 2: Email */}
                    <motion.div 
                      whileHover={{ scale: 1.015, rotate: -0.8, y: -2 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className="flex gap-4 p-4 bg-[#E0F2FE] border border-sky-200/80 rounded-2xl shadow-sm hover:shadow-xl hover:border-sky-300 transition-shadow cursor-pointer group"
                    >
                      <div className="p-3 bg-[#0284C7] text-white rounded-xl h-fit shrink-0 group-hover:scale-110 transition-transform">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase block mb-0.5 font-bold">Email Officiel</span>
                        <a id="contact-email-link" href="mailto:contact@et.ma" className="text-xs sm:text-sm font-bold text-[#0C4A6E] hover:text-[#0284C7] transition-colors block">
                          contact@et.ma
                        </a>
                        <span className="text-[11px] text-[#0C4A6E]/70 block mt-0.5">Réponse garantie sous 24 heures</span>
                      </div>
                    </motion.div>

                    {/* Item 3: Address */}
                    <motion.div 
                      whileHover={{ scale: 1.015, rotate: 0.8, y: -2 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className="flex gap-4 p-4 bg-[#E0F2FE] border border-sky-200/80 rounded-2xl shadow-sm hover:shadow-xl hover:border-sky-300 transition-shadow cursor-pointer group"
                    >
                      <div className="p-3 bg-[#0284C7] text-white rounded-xl h-fit shrink-0 group-hover:scale-110 transition-transform">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase block mb-0.5 font-bold">Siège Social</span>
                        <span className="text-xs sm:text-sm font-bold text-[#0C4A6E] leading-relaxed block">
                          5ème étage, 8 Bd Al Massira Al Khadra, Casablanca 20100
                        </span>
                        <span className="text-[11px] text-[#0C4A6E]/70 block mt-0.5">Maroc, Quartier Maarif</span>
                      </div>
                    </motion.div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-sky-200/60 flex items-center gap-2 text-xs text-[#0284C7] font-mono uppercase tracking-wider font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Horaires : Samedi de 09:00 à 13:00</span>
                </div>
              </div>

              {/* Interactive Luxury Map Visualizer Block */}
              <div className="lg:col-span-7 relative">
                <div className="relative bg-[#E0F2FE] border border-sky-200/90 p-8 md:p-10 rounded-3xl shadow-xl h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono tracking-[0.25em] text-[#0284C7] uppercase block mb-2 font-bold">
                      IMPLANTATION DU SIÈGE
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0C4A6E] mb-6">
                      Notre adresse à Casablanca
                    </h3>

                    {/* Stylized Simulated Map Container with Office Building Hover Effect */}
                    <div className="relative w-full h-[220px] bg-white border border-sky-200 rounded-2xl overflow-hidden flex items-center justify-center p-6 mb-6 shadow-inner group/map cursor-pointer">
                      {/* Grid representation */}
                      <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(#0284C7_1px,transparent_1px)] [background-size:16px_16px]" />
                      <div className="absolute w-[80%] h-[1px] bg-sky-300 rotate-12" />
                      <div className="absolute w-[60%] h-[1px] bg-sky-300 -rotate-45" />
                      <div className="absolute w-[40%] h-[1px] bg-sky-400 rotate-90" />
                      
                      {/* Compass/Coordinate elements */}
                      <div className="absolute top-4 left-4 text-[9px] text-[#0284C7] font-mono uppercase tracking-wider flex items-center gap-1.5 font-bold z-10">
                        <Compass className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>33.5859° N, 7.6322° W</span>
                      </div>

                      {/* Hover Prompt Pill */}
                      <div className="absolute top-3.5 right-3.5 bg-[#0284C7] text-white text-[9.5px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm group-hover/map:opacity-0 transition-opacity z-10">
                        <Eye className="w-3 h-3" />
                        <span>Aperçu du bâtiment</span>
                      </div>

                      <div className="absolute bottom-4 right-4 text-[9px] text-[#0284C7] font-mono font-bold z-10">
                        NIVEAU : 5ÈME ÉTAGE
                      </div>

                      {/* Map Marker Pin */}
                      <div className="flex flex-col items-center relative z-10 group-hover/map:scale-110 transition-transform duration-300">
                        <div className="p-3.5 bg-[#0284C7] text-white border-2 border-white rounded-full shadow-xl animate-bounce">
                          <MapPin className="w-5 h-5 fill-white/20" />
                        </div>
                        <div className="w-2.5 h-2.5 bg-[#0284C7] rounded-full border border-white mt-1" />
                      </div>

                      {/* Label Card */}
                      <div className="absolute bottom-4 left-4 p-2 bg-white/95 border border-sky-200 text-[10px] font-mono text-[#0C4A6E] rounded-lg shadow-sm z-10">
                        <strong className="font-bold">Efficient Technology</strong>
                        <span className="block text-[9px] text-[#0284C7] mt-0.5">Bd Al Massira</span>
                      </div>

                      {/* Hover Effect Overlay: Office Building Thumbnail Photo */}
                      <div className="absolute inset-0 bg-[#0A2239]/90 backdrop-blur-sm opacity-0 group-hover/map:opacity-100 scale-98 group-hover/map:scale-100 transition-all duration-300 z-20 p-3.5 flex items-center gap-4 text-white pointer-events-none">
                        <div className="w-32 h-full rounded-xl overflow-hidden border border-sky-400/40 shadow-lg shrink-0 relative">
                          <img
                            src={officeBuildingImg}
                            alt="Bâtiment du Siège Efficient Technology Maarif Casablanca"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>

                        <div className="flex-1 flex flex-col justify-center">
                          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#38BDF8] uppercase font-bold mb-1">
                            <Building className="w-3.5 h-3.5" />
                            <span>Siège Social ET.ma</span>
                          </div>
                          <h4 className="text-xs font-serif font-bold text-white mb-1">
                            8 Bd Al Massira Al Khadra
                          </h4>
                          <p className="text-[10.5px] text-sky-100/90 font-light leading-snug">
                            Quartier Maarif, 5ème Étage. Entrée sécurisée avec parking sous-terrain visiteurs.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-white/80 border-l-4 border-[#0284C7] rounded-r-xl text-xs text-[#0C4A6E]/90 font-light leading-relaxed shadow-sm">
                      Situés au cœur du quartier Maarif à Casablanca, nos bureaux sont facilement accessibles depuis les principaux axes d’affaires. Un parking sous-terrain réservé aux visiteurs est disponible au pied du bâtiment.
                    </div>
                  </div>

                  <a
                    id="contact-gps-btn"
                    href="https://maps.app.goo.gl/mQSUjJ1YddqQ1AWs5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-6 py-3.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md flex items-center justify-center gap-2 group transition-all"
                  >
                    <span>Lancer l'itinéraire GPS</span>
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Footer Branding */}
      <Footer />

      {/* Quote request Modal */}
      <QuoteRequest
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preSelectedSolution={preSelectedSolution}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />
    </div>
  );
}
