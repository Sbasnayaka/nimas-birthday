import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useSplash } from '../useSplash';

export default function SectionThree() {
  const ref = useRef(null);
  // This triggers the beautiful golden stardust splash
  useSplash(ref, 'stardust');

  return (
    <section ref={ref} className="min-h-screen flex flex-col items-center justify-center relative px-6 py-24">
      <div className="max-w-3xl text-center z-10 space-y-8">
        <motion.h1 
          className="text-5xl md:text-7xl font-script text-magic-gold drop-shadow-[0_0_30px_rgba(253,224,139,0.5)]"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          Happyyyy birthday Nimaaaaaaaaaaa Ritaaaaa.
        </motion.h1>

        <div className="space-y-4 text-xl md:text-2xl font-light text-magic-pearl">
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}>
            Have a fabulous future.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1 }} className="font-serif italic text-magic-lavender">
            "I always love you and I'm always here for you."
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1 }} className="text-sm tracking-widest uppercase text-gray-500">
            Distance, time, and life changes nothing about that.
          </motion.p>
        </div>

        <motion.div 
          className="pt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1.5 }}
        >
          <h3 className="text-3xl md:text-5xl font-serif text-white mb-4">Love you, nimaaaa.</h3>
          <p className="text-magic-rose tracking-[0.3em] uppercase text-sm font-semibold mt-8">
            — Your Annoying Sanuuuu
          </p>
        </motion.div>
      </div>
    </section>
  );
}