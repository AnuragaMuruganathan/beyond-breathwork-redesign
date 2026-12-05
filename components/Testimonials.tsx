'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="frame bg-brand-cream">
      <div className="mx-auto flex h-full w-full max-w-wrap flex-col items-center justify-center px-[var(--gutter)] py-[var(--section-y)] text-center">
        <ScrollReveal>
          <h2 className="text-2xl tracking-wide text-brand-dark sm:text-3xl lg:text-4xl">
            What People Are Saying
          </h2>
        </ScrollReveal>

        <div className="relative mt-4 flex w-full max-w-3xl flex-1 flex-col justify-center lg:mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-brand-blue/20">
                <Image
                  src={testimonials[active].image}
                  alt={testimonials[active].name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <blockquote className="mt-4 text-base leading-relaxed tracking-wide text-brand-dark/80 sm:text-lg lg:text-xl">
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>
              <cite className="mt-3 not-italic text-sm tracking-wide text-brand-coral">
                {testimonials[active].name}
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-2 flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 w-2 rounded-full transition-colors ${i === active ? 'bg-brand-coral' : 'bg-brand-dark/20'}`}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
