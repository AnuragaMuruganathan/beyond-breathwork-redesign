'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { articles, testimonials } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function Insights() {
  const [active, setActive] = useState(0);

  return (
    <section id="science" className="frame bg-brand-creamDark">
      <div className="mx-auto flex h-full w-full max-w-wrap flex-col px-[var(--gutter)] py-[var(--section-y)]">
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
          <div className="flex min-h-0 flex-col">
            <ScrollReveal>
              <h2 className="text-2xl tracking-wide text-brand-dark sm:text-3xl lg:text-4xl">
                Science & Experience
              </h2>
            </ScrollReveal>
            <div className="mt-3 flex min-h-0 flex-1 flex-col gap-3 lg:mt-4 lg:gap-4">
              {articles.map((article, i) => (
                <ScrollReveal key={article.title} delay={i * 0.15} className="min-h-0 flex-1">
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.02 }}
                    className="group relative block h-full min-h-0 overflow-hidden rounded-3xl"
                  >
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                      <h3 className="max-w-md text-sm leading-snug tracking-wide sm:text-base lg:text-lg">
                        {article.title}
                      </h3>
                    </div>
                  </motion.a>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="flex min-h-0 flex-col justify-center rounded-3xl bg-brand-cream p-4 text-center sm:p-6 lg:p-8">
            <ScrollReveal>
              <h2 className="text-2xl tracking-wide text-brand-dark sm:text-3xl lg:text-4xl">
                What People Are Saying
              </h2>
            </ScrollReveal>

            <div className="relative mt-3 flex min-h-[160px] flex-1 flex-col justify-center lg:mt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center justify-center"
                >
                  <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-brand-blue/20">
                    <Image
                      src={testimonials[active].image}
                      alt={testimonials[active].name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed tracking-wide text-brand-dark/80 sm:text-base">
                    &ldquo;{testimonials[active].quote}&rdquo;
                  </blockquote>
                  <cite className="mt-2 not-italic text-xs tracking-wide text-brand-coral">
                    {testimonials[active].name}
                  </cite>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-2 flex justify-center gap-2">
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
        </div>
      </div>
    </section>
  );
}
