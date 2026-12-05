'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { articles } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function Science() {
  return (
    <section id="science" className="frame bg-brand-creamDark">
      <div className="mx-auto flex h-full w-full max-w-wrap flex-col px-[var(--gutter)] py-[var(--section-y)]">
        <ScrollReveal>
          <h2 className="max-w-2xl text-2xl tracking-wide text-brand-dark sm:text-3xl lg:text-4xl">
            Read the science and experience of breathwork and beyond
          </h2>
        </ScrollReveal>

        <div className="mt-4 flex flex-1 flex-col gap-3 sm:mt-6 sm:flex-row lg:gap-4">
          {articles.map((article, i) => (
            <ScrollReveal key={article.title} delay={i * 0.15} className="flex-1">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                className="group relative block h-full min-h-[180px] overflow-hidden rounded-3xl sm:min-h-0"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 text-white sm:p-6">
                  <h3 className="max-w-md text-base leading-snug tracking-wide sm:text-lg lg:text-xl">
                    {article.title}
                  </h3>
                </div>
              </motion.a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
