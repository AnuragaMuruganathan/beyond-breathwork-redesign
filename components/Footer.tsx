'use client';

import { menu } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="flex h-[var(--footer-h)] flex-col justify-center bg-brand-dark py-4 text-white">
      <div className="mx-auto flex h-full max-w-wrap flex-col items-center justify-between px-[var(--gutter)] text-center">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {menu.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[--nav-size] tracking-wide text-white/70 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <p className="text-xs tracking-wide text-white/40">
          &copy; {new Date().getFullYear()} Beyond Breathwork. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
