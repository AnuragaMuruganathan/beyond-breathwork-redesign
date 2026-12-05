'use client';

import { motion } from 'framer-motion';
import { services } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function Services() {
  return (
    <section id="services" className="frame bg-brand-cream">
      <div className="mx-auto flex h-full w-full max-w-wrap flex-col px-[var(--gutter)] py-[var(--section-y)]">
        <ScrollReveal>
          <h2 className="max-w-3xl text-center text-2xl leading-snug tracking-wide text-brand-dark sm:text-3xl lg:text-4xl">
            Supporting physical, mental, and emotional well-being
          </h2>
        </ScrollReveal>

        <div className="mt-4 flex flex-1 flex-col justify-center gap-3 sm:mt-6 lg:gap-4">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.1} className="h-full">
              <motion.a
                href={service.href}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex h-full min-h-[72px] items-center justify-center rounded-2xl bg-brand-coral px-6 text-center text-base tracking-wide text-white shadow-sm transition-shadow hover:shadow-md sm:min-h-[88px] sm:text-lg"
              >
                {service.title}
              </motion.a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
