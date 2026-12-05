'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { experiences, values } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

const icons = [
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-6h-2v6zm0-8h2V7h-2v2z"/></svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
];

export default function Experience() {
  return (
    <section id="experience" className="frame bg-brand-cream">
      <div className="mx-auto grid h-full w-full max-w-wrap grid-cols-1 items-stretch gap-4 px-[var(--gutter)] py-[var(--section-y)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
        <ScrollReveal className="relative min-h-[220px] overflow-hidden rounded-3xl sm:min-h-0">
          <Image
            src="/assets/breathwork-meditation.webp"
            alt="Breathwork session"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </ScrollReveal>

        <div className="flex min-h-0 flex-col justify-center gap-3 lg:gap-4">
          <ScrollReveal>
            <h2 className="text-2xl tracking-wide text-brand-dark sm:text-3xl lg:text-4xl">
              What You&apos;ll Experience
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-2 lg:gap-3">
            {experiences.map((item, i) => (
              <ScrollReveal key={item.title} delay={0.1 + i * 0.08}>
                <div className="rounded-2xl bg-white p-3 shadow-sm sm:p-4">
                  <h3 className="text-sm tracking-wide text-brand-blue sm:text-base">{item.title}</h3>
                  <p className="mt-0.5 text-xs leading-snug tracking-wide text-brand-dark/70">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-2 gap-2 lg:gap-3">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                whileHover={{ y: -3 }}
                className="flex flex-col items-center rounded-2xl bg-brand-creamDark p-2 text-center sm:p-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                  {icons[i]}
                </div>
                <h4 className="mt-1 text-xs tracking-wide text-brand-dark">{value.title}</h4>
                <p className="mt-0.5 text-[10px] leading-snug tracking-wide text-brand-dark/60">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
