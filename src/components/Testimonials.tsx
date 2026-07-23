import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import telematicsHeroBg from '../assets/images/telematics_hero_bg_1784657798321.jpg';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const nextTestimonial = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const current = TESTIMONIALS_DATA[index];

  return (
    <section className="py-24 bg-[#0A1612] text-white relative overflow-hidden border-t border-sky-900/20">
      {/* Background overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <img
          src={telematicsHeroBg}
          alt="Atmospheric Background"
          className="w-full h-full object-cover filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1612] via-[#0A1612]/90 to-[#0A1612]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <span className="text-[10px] font-mono tracking-[0.25em] text-[#38BDF8] uppercase block mb-3 font-bold">
          RETOUR D'EXPÉRIENCE PARTENAIRES
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight mb-12">
          La voix de nos clients
        </h2>

        <div className="relative w-full max-w-3xl min-h-[280px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="w-full bg-[#E0F2FE] text-[#0C4A6E] p-8 sm:p-10 rounded-2xl shadow-2xl border border-sky-200/80 flex flex-col items-center relative overflow-hidden"
            >
              {/* Quote icon background */}
              <div className="text-[#0284C7] opacity-20 mb-4">
                <Quote className="w-10 h-10 fill-[#0284C7]" />
              </div>

              {/* Text */}
              <p className="text-sm sm:text-base md:text-lg text-[#0C4A6E] leading-relaxed max-w-2xl font-serif italic mb-6 px-2 font-medium">
                "{current.text}"
              </p>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#0284C7] text-[#0284C7]" />
                ))}
              </div>

              {/* Author Info */}
              <span className="text-xs font-sans font-bold uppercase text-[#0C4A6E] tracking-widest block">
                {current.author}
              </span>
              <span className="text-xs text-[#0284C7] font-medium uppercase tracking-wider block mt-1">
                {current.role} — <strong className="font-bold text-[#0C4A6E]">{current.company}</strong>
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center gap-6 mt-10">
          <button
            id="testimonial-prev"
            onClick={prevTestimonial}
            className="p-3 bg-sky-950/80 border border-sky-700/60 hover:bg-[#0284C7] text-white rounded-xl transition-all focus:outline-none shadow-md"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-2">
            {TESTIMONIALS_DATA.map((_, i) => (
              <button
                id={`testimonial-dot-${i}`}
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'bg-[#38BDF8] w-7' : 'bg-sky-800/60 w-2'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            id="testimonial-next"
            onClick={nextTestimonial}
            className="p-3 bg-sky-950/80 border border-sky-700/60 hover:bg-[#0284C7] text-white rounded-xl transition-all focus:outline-none shadow-md"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
