'use client';

import { motion } from 'framer-motion';
import { values } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

const icons = [
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6"><path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-6h-2v6zm0-8h2V7h-2v2z"/></svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
];

export default function Values() {
  return (
    <section id="values" className="frame bg-brand-creamDark">
      <div className="mx-auto flex h-full w-full max-w-wrap flex-col px-[var(--gutter)] py-[var(--section-y)]">
        <ScrollReveal>
          <h2 className="text-center text-2xl tracking-wide text-brand-dark sm:text-3xl lg:text-4xl">
            Breath-Based Transformation
          </h2>
        </ScrollReveal>

        <div className="mt-4 grid flex-1 gap-3 sm:grid-cols-2 lg:mt-6 lg:gap-4">
          {values.map((value, i) => (
            <ScrollReveal key={value.title} delay={i * 0.1} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                className="flex h-full flex-col items-center justify-center rounded-3xl bg-brand-cream p-4 text-center shadow-sm transition-shadow hover:shadow-md sm:p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                  {icons[i]}
                </div>
                <h3 className="mt-3 text-base tracking-wide text-brand-dark">{value.title}</h3>
                <p className="mt-1 text-xs leading-snug tracking-wide text-brand-dark/60">{value.text}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
