'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section id="top" className="relative h-svh w-full overflow-clip">
      {prefersReducedMotion ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/hero-poster.webp)' }}
        />
      ) : (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/hero-poster.webp"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/assets/hero-video.mp4" type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-[var(--gutter)] text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-4xl text-4xl leading-tight tracking-wide sm:text-5xl md:text-6xl lg:text-7xl"
        >
          BEYOND BREATHWORK
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-4 max-w-xl text-base tracking-widest text-white/90 sm:text-lg"
        >
          BREATH-LED TRANSFORMATION
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#services"
            className="rounded-full bg-brand-coral px-7 py-3 text-sm tracking-wide text-white transition-transform hover:scale-105"
          >
            Explore Services
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/60 px-7 py-3 text-sm tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            Book a Session
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce md:block"
      >
        <div className="h-8 w-5 rounded-full border-2 border-white/50">
          <div className="mx-auto mt-1.5 h-1.5 w-1 rounded-full bg-white/80" />
        </div>
      </motion.div>
    </section>
  );
}
