import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useSplash } from '../useSplash';

export default function SectionTwo() {
  const ref = useRef(null);
  useSplash(ref, 'magical');

  return (
    <section ref={ref} className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-20 relative">
      {/* Photo */}
      <motion.div 
        className="relative w-full max-w-md"
        initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-magic-lavender to-magic-rose rounded-2xl blur-2xl opacity-40 animate-pulse" />
        <img 
          src="/bff.jpg" 
          alt="Nima and Sanu" 
          className="relative z-10 w-full rounded-2xl shadow-2xl border border-white/20"
        />
      </motion.div>

      {/* Text */}
      <div className="max-w-lg text-center md:text-left z-10">
        <motion.h2 
          className="text-4xl md:text-6xl font-serif text-white mb-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Since <span className="text-magic-rose italic">2019</span>
        </motion.h2>
        <motion.div 
          className="space-y-6 text-gray-300 text-lg font-light"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p>That's where this Mogalll friendship started.</p>
          <p>Time flies. Different places, different routines, different lives... but some things neverrrrr everrrrr change.</p>
          <p className="text-xl font-serif text-magic-gold italic border-l-2 border-magic-rose pl-4">
            "You're still my Nakiiiiiiii Broooo, no matter how far life takes us."
          </p>
        </motion.div>
      </div>
    </section>
  );
}