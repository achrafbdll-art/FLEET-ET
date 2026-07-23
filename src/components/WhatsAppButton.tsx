import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(true);

  // WhatsApp link format for Morocco (+212 646-182631)
  const whatsappUrl = "https://wa.me/212646182631?text=Bonjour%20Efficient%20Technology,%20je%20souhaite%20obtenir%20des%20informations%20sur%20vos%20solutions%20de%20t%C3%A9l%C3%A9matique.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-none">
      
      {/* Optional Tooltip Card */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3, delay: 0.8 }}
            className="pointer-events-auto bg-white border border-sky-100 shadow-xl rounded-2xl p-3.5 max-w-[240px] text-xs text-[#0C4A6E] relative group mb-1 flex items-start gap-2.5"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-1.5 -left-1.5 bg-[#0C4A6E] text-white rounded-full p-0.5 hover:bg-[#0284C7] transition-colors"
              aria-label="Fermer le message"
            >
              <X className="w-3 h-3" />
            </button>

            <div className="w-2.5 h-2.5 bg-[#25D366] rounded-full shrink-0 mt-1 animate-pulse" />
            
            <div className="flex-1">
              <span className="font-bold text-[11px] uppercase tracking-wider block text-[#25D366] font-mono mb-0.5">
                Support Direct WhatsApp
              </span>
              <p className="text-[11px] leading-snug font-light text-[#0C4A6E]/90">
                Besoin d'une étude technique rapide ? Discutez avec nos ingénieurs.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.a
        id="whatsapp-floating-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="pointer-events-auto relative p-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-2xl flex items-center justify-center group transition-colors focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        aria-label="Contacter Efficient Technology sur WhatsApp"
      >
        {/* Pulsing Outer Glow Ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping -z-10" />

        {/* WhatsApp Official SVG Icon */}
        <svg
          className="w-7 h-7 fill-current drop-shadow-md"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path d="M12.031 2c-5.417 0-9.826 4.409-9.826 9.826 0 1.728.45 3.419 1.303 4.906l-1.383 5.054 5.174-1.357c1.439.785 3.061 1.203 4.727 1.203 5.418 0 9.827-4.409 9.827-9.826 0-2.628-1.023-5.1-2.882-6.958a9.78 9.78 0 0 0-6.94-2.848zm0 1.9c4.368 0 7.926 3.558 7.926 7.926 0 2.12-.826 4.113-2.325 5.613a7.896 7.896 0 0 1-5.601 2.313c-1.464 0-2.895-.407-4.14-1.176l-.296-.182-3.076.806.821-3.003-.198-.315a7.892 7.892 0 0 1-1.211-4.256c0-4.368 3.558-7.926 7.926-7.926zm-3.41 4.225c-.21 0-.551.079-.84.394-.289.315-1.103 1.076-1.103 2.625 0 1.549 1.129 3.045 1.286 3.255.158.21 2.22 3.39 5.38 4.755.752.325 1.339.519 1.797.665.755.24 1.442.206 1.985.125.606-.09 1.864-.761 2.126-1.496.262-.735.262-1.365.184-1.496-.079-.131-.289-.21-.604-.368-.315-.158-1.864-.919-2.153-1.024-.289-.105-.5-.158-.71.158-.21.315-.814 1.024-.998 1.234-.184.21-.368.236-.683.079-.315-.158-1.33-.49-2.533-1.563-.937-.835-1.57-1.866-1.754-2.181-.184-.315-.019-.485.138-.642.141-.141.315-.368.473-.551.158-.184.21-.315.315-.525.105-.21.052-.394-.026-.551-.079-.158-.71-1.711-.972-2.342-.255-.615-.515-.531-.71-.541l-.604-.01z"/>
        </svg>

        {/* Hover label */}
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-[#0C4A6E] text-white text-xs font-semibold rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Discuter sur WhatsApp (+212 646-182631)
        </span>
      </motion.a>

    </div>
  );
}
