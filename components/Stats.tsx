'use client';

import { stats } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function Stats() {
  return (
    <section id="stats" className="frame bg-brand-dark text-white">
      <div className="mx-auto flex h-full w-full max-w-wrap flex-col justify-center px-[var(--gutter)] py-[var(--section-y)]">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 0.08} className="text-center">
              <div className="text-5xl leading-none tracking-wide text-brand-coral sm:text-6xl lg:text-7xl">
                {stat.value}
                {stat.suffix && <span className="text-2xl sm:text-3xl lg:text-4xl">{stat.suffix}</span>}
              </div>
              <p className="mx-auto mt-2 max-w-[180px] text-sm leading-snug tracking-wide text-white/70 sm:text-base">
                {stat.text}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
