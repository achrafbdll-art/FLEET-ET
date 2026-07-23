import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SECTORS_DATA } from '../data';
import { ArrowUpRight, CheckCircle2, Award, ShieldCheck, Compass, Truck, HardHat, Car, Zap, HeartPulse } from 'lucide-react';
import carFleetAerial from '../assets/images/car_fleet_aerial_1784491232069.jpg';
import telematicsHeroBg from '../assets/images/telematics_hero_bg_1784657798321.jpg';
import fuelAnalyticsDashboard from '../assets/images/fuel_analytics_dashboard_1784586840611.jpg';

export default function Sectors() {
  const [activeTab, setActiveTab] = useState(SECTORS_DATA[0].id);

  const activeSector = SECTORS_DATA.find((s) => s.id === activeTab) || SECTORS_DATA[0];
  const activeIndex = SECTORS_DATA.findIndex((s) => s.id === activeTab);

  // Sector image mapping
  const getSectorImage = (id: string) => {
    switch (id) {
      case 'logistique':
        return carFleetAerial;
      case 'transport':
        return telematicsHeroBg;
      case 'btp':
        return fuelAnalyticsDashboard;
      case 'assistance':
        return carFleetAerial;
      case 'energies':
        return telematicsHeroBg;
      case 'medical':
        return carFleetAerial;
      default:
        return carFleetAerial;
    }
  };

  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'logistique': return <Compass className="w-5 h-5" />;
      case 'transport': return <Truck className="w-5 h-5" />;
      case 'btp': return <HardHat className="w-5 h-5" />;
      case 'assistance': return <Car className="w-5 h-5" />;
      case 'energies': return <Zap className="w-5 h-5" />;
      case 'medical': return <HeartPulse className="w-5 h-5" />;
      default: return <Compass className="w-5 h-5" />;
    }
  };

  return (
    <section id="secteurs" className="py-24 bg-[#FAF8F5] text-[#0C4A6E] relative overflow-hidden border-t border-b border-sky-100">
      
      {/* Moroccan Zellij Geometric Lattice Pattern Background (Matching Reference Photo) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0 overflow-hidden">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="zellij-grid" width="120" height="80" patternUnits="userSpaceOnUse">
              {/* Outer boundary lines */}
              <path
                d="M0 0 H120 M0 20 H120 M0 40 H120 M0 60 H120 M0 80 H120
                   M0 0 V80 M20 0 V80 M40 0 V80 M60 0 V80 M80 0 V80 M100 0 V80 M120 0 V80"
                fill="none"
                stroke="#0284C7"
                strokeWidth="1"
              />
              {/* Interlocking geometric motifs: vertical tall rectangles and squares */}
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

            <linearGradient id="zellij-fade-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
            </linearGradient>

            <mask id="zellij-mask-fade">
              <rect width="100%" height="100%" fill="url(#zellij-fade-gradient)" />
            </mask>
          </defs>

          <rect width="100%" height="100%" fill="url(#zellij-grid)" mask="url(#zellij-mask-fade)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#0284C7] uppercase block mb-3 font-bold">
            ANALYSE SECTORIELLE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-serif text-[#0C4A6E] tracking-tight leading-tight whitespace-normal lg:whitespace-nowrap">
            Des solutions façonnées pour les exigences de votre métier
          </h2>
        </div>

        {/* Editorial Photo-Flanked Interactive Layout (As in reference image) */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Flank: Photo Card */}
          <div className="lg:col-span-3 hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl border border-sky-200 bg-[#0A2239] group h-[380px] flex flex-col justify-end p-6"
              >
                <img
                  src={getSectorImage(activeSector.id)}
                  alt={activeSector.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2239] via-[#0A2239]/40 to-transparent" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 p-2 bg-[#0284C7] text-white rounded-lg mb-3 shadow-md">
                    {getSectorIcon(activeSector.id)}
                  </div>
                  <span className="text-[10px] font-mono text-[#38BDF8] uppercase tracking-widest font-bold block mb-1">
                    SECTEUR 0{activeIndex + 1}
                  </span>
                  <h4 className="text-lg font-bold text-white font-sans leading-tight">
                    {activeSector.title}
                  </h4>
                  <p className="text-xs text-sky-100/80 font-light mt-1">
                    {activeSector.tagline}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Column: Massive Editorial Typography List (Matching Photo) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-3 py-4">
            {SECTORS_DATA.map((sector, index) => {
              const isActive = sector.id === activeTab;
              return (
                <button
                  id={`sector-list-item-${sector.id}`}
                  key={sector.id}
                  onClick={() => setActiveTab(sector.id)}
                  className={`w-full text-left py-2.5 px-3 rounded-xl transition-all duration-300 flex items-center gap-3 group cursor-pointer ${
                    isActive
                      ? 'text-[#0284C7] bg-sky-100/60 font-bold scale-[1.02]'
                      : 'text-[#0C4A6E] hover:text-[#0284C7] hover:bg-sky-50/50'
                  }`}
                >
                  {/* Diagonal Arrow for active item (As in reference image) */}
                  <span className="w-7 h-7 flex items-center justify-center shrink-0">
                    {isActive ? (
                      <ArrowUpRight className="w-7 h-7 text-[#0284C7] stroke-[2.5] transform transition-transform duration-300" />
                    ) : (
                      <span className="text-xs font-mono text-sky-400 font-normal">
                        0{index + 1}
                      </span>
                    )}
                  </span>

                  {/* Title */}
                  <span className={`text-xl sm:text-2xl md:text-3xl font-sans tracking-tight transition-all duration-300 ${
                    isActive ? 'font-black text-[#0284C7]' : 'font-semibold text-[#0C4A6E]/80 group-hover:text-[#0284C7]'
                  }`}>
                    {sector.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Flank: Detailed Sector Info Card */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-[#E0F2FE] border border-sky-200/80 p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col justify-between"
              >
                <div>
                  {/* Badge & Title */}
                  <div className="mb-4">
                    <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase font-bold block mb-1">
                      {activeSector.tagline}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-sans text-[#0C4A6E]">
                      {activeSector.title}
                    </h3>
                  </div>

                  {/* Intro Description */}
                  <p className="text-xs text-[#0C4A6E]/80 font-light leading-relaxed mb-6 border-b border-sky-200 pb-4">
                    {activeSector.description}
                  </p>

                  {/* Action Points */}
                  <div className="space-y-3 mb-6">
                    <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase font-bold block mb-2">
                      PROJECTIONS OPÉRATIONNELLES :
                    </span>
                    {activeSector.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                        <span className="text-[10px] font-mono font-bold text-[#0284C7] shrink-0 pt-0.5">0{i+1}</span>
                        <p className="text-xs text-[#0C4A6E] font-medium leading-relaxed">
                          {pt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Why Choose Us */}
                <div className="p-4 bg-[#0A2239] text-white rounded-xl shadow-md border border-sky-800">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                    <span className="text-[10px] font-mono tracking-wider text-[#38BDF8] uppercase font-bold">
                      Pourquoi Efficient Technology ?
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {activeSector.whyUs.map((wu, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] font-sans text-sky-100 font-light leading-tight">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                        <span>{wu}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

