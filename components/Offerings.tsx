'use client';

import { motion } from 'framer-motion';
import { services, stats } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function Offerings() {
  return (
    <section id="services" className="frame relative bg-brand-cream">
      <img
        src="/assets/ananda-flow.webp"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.06]"
      />
      <div className="relative z-10 mx-auto grid h-full w-full max-w-wrap grid-rows-[auto_minmax(0,1fr)] gap-3 px-[var(--gutter)] py-[var(--section-y)]">
        <ScrollReveal>
          <h2 className="max-w-3xl text-center text-xl leading-snug tracking-wide text-brand-dark sm:text-2xl lg:text-3xl">
            Supporting physical, mental, and emotional well-being
          </h2>
        </ScrollReveal>

        <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-2 lg:gap-3">
          <div className="grid min-h-0 grid-cols-1 gap-2 sm:grid-cols-3 lg:gap-3">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.1} className="min-h-0">
                <motion.a
                  href={service.href}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex h-full flex-col items-start justify-end rounded-2xl bg-brand-coral p-4 text-left text-white shadow-sm transition-shadow hover:shadow-md sm:p-5"
                >
                  <span className="text-base font-normal tracking-wide sm:text-lg">{service.title}</span>
                  <span className="mt-1 text-xs leading-snug tracking-wide text-white/80 sm:text-sm">{service.description}</span>
                </motion.a>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-1 rounded-2xl bg-brand-dark p-2 lg:gap-2 lg:p-3">
            {stats.map((stat, i) => (
              <div key={i} className="text-center text-white">
                <div className="text-2xl leading-none tracking-wide text-brand-coral sm:text-3xl lg:text-4xl">
                  {stat.value}
                  {stat.suffix && <span className="text-base sm:text-lg">{stat.suffix}</span>}
                </div>
                <p className="mx-auto mt-0.5 max-w-[140px] text-[9px] leading-tight tracking-wide text-white/70 sm:text-[10px]">
                  {stat.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
