import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useSplash } from '../useSplash';

export default function SectionOne() {
  const ref = useRef(null);
  useSplash(ref, 'magical');

  return (
    <section ref={ref} className="min-h-screen flex flex-col items-center justify-center relative px-4">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-6xl font-serif text-magic-gold mb-4 italic">
          A Little Surprise...
        </h2>
        <p className="text-magic-lavender tracking-widest uppercase text-sm">urrr Magical Donkey Squad Has Arrived</p>
      </motion.div>

      <div className="relative w-full max-w-4xl h-[400px] flex justify-center items-center">
        {/* Shrek Floating */}
        <motion.div 
          className="absolute z-20 bottom-10 left-1/2 -translate-x-1/2 flex items-end animate-float"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <div className="glass-card px-6 py-4 rounded-2xl rounded-br-none mr-4 mb-8 max-w-[250px] text-sm text-magic-pearl relative">
            "Happyyyy 21st Nimaaaaaaaa!!!."
            <div className="absolute -bottom-2 right-0 w-4 h-4 bg-white/10 backdrop-blur-md transform rotate-45 border-r border-b border-white/10" />
          </div>
          <img src="/shrek.png" alt="Shrek" className="w-40 md:w-64 drop-shadow-[0_0_20px_rgba(184,181,255,0.4)]" />
        </motion.div>

        {/* Donkey Floating Left */}
        <motion.img 
          src="/donkey.png" 
          alt="Donkey" 
          className="absolute left-0 md:left-20 top-10 w-32 md:w-48 animate-float-delayed drop-shadow-2xl"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        />

        {/* Donkey Floating Right */}
        <motion.img 
          src="/donkey.png" 
          alt="Donkey" 
          className="absolute right-0 md:right-20 bottom-20 w-24 md:w-40 animate-float drop-shadow-2xl transform -scale-x-100"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        />
      </div>
    </section>
  );
}