'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { menu } from '@/lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="relative top-0 left-0 right-0 z-50 h-[var(--header-h)] bg-brand-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-wrap items-center justify-between px-[var(--gutter)]">
          <a href="#top" className="relative h-10 w-10 lg:h-12 lg:w-12">
            <Image
              src="/assets/logo.webp"
              alt="Beyond Breathwork"
              fill
              className="object-contain"
              priority
            />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {menu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.href);
                }}
                className="text-[--nav-size] tracking-wide text-brand-dark/80 transition-colors hover:text-brand-blue"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleClick('#contact');
              }}
              className="rounded-full bg-brand-blue px-5 py-2 text-[--nav-size] tracking-wide text-white transition-transform hover:scale-105"
            >
              Book Now
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Toggle menu"
          >
            <span
              className={`h-0.5 w-6 bg-brand-dark transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span className={`h-0.5 w-6 bg-brand-dark transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span
              className={`h-0.5 w-6 bg-brand-dark transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-brand-cream px-[var(--gutter)] pt-[var(--header-h)] lg:hidden">
          <nav className="flex flex-col items-center justify-center gap-6 py-12">
            {menu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.href);
                }}
                className="text-2xl tracking-wide text-brand-dark transition-colors hover:text-brand-blue"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleClick('#contact');
              }}
              className="mt-4 rounded-full bg-brand-blue px-8 py-3 text-lg tracking-wide text-white"
            >
              Book Now
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
