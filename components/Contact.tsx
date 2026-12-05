'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:hello@beyond-breathwork.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="frame contact-frame relative bg-brand-blue text-white">
      <img
        src="/assets/ananda-flow.webp"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.08]"
      />
      <div className="contact-grid relative z-10 mx-auto grid h-full w-full max-w-wrap grid-cols-1 grid-rows-[auto_minmax(0,1fr)] px-[var(--gutter)] py-[var(--section-y)] lg:grid-cols-2 lg:grid-rows-1">
        <div className="contact-col flex flex-col justify-center">
          <ScrollReveal>
            <h2 className="contact-head text-2xl tracking-wide sm:text-3xl">Ready To Breathe?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="contact-body mt-1 max-w-md text-sm leading-relaxed tracking-wide text-white/80">
              Book an intro session, a private group, or a retreat. We will get back to you within 24 hours.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="contact-stack mt-3 flex flex-col gap-2 sm:flex-row">
              <motion.a
                href="#services"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="contact-btn rounded-full bg-white px-6 py-2 text-center text-sm tracking-wide text-brand-blue"
              >
                See More Info
              </motion.a>
              <motion.a
                href="mailto:hello@beyond-breathwork.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="contact-btn rounded-full border border-white/50 px-6 py-2 text-center text-sm tracking-wide text-white"
              >
                Email Us
              </motion.a>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="contact-stack mt-3 flex flex-wrap gap-2 text-xs tracking-wide text-white/70 sm:max-w-md">
              <span className="contact-badge rounded-full bg-white/10 px-3 py-1">hello@beyond-breathwork.com</span>
              <span className="contact-badge rounded-full bg-white/10 px-3 py-1">Reply within 24h</span>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.15} className="contact-col flex min-h-0 flex-col justify-center">
          <form onSubmit={handleSubmit} className="contact-form rounded-3xl bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <div className="contact-stack flex flex-col gap-2">
              <div>
                <label htmlFor="name" className="text-xs tracking-wide text-white/80">Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="contact-input mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm tracking-wide text-white placeholder-white/40 outline-none focus:border-white"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs tracking-wide text-white/80">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="contact-input mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm tracking-wide text-white placeholder-white/40 outline-none focus:border-white"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-xs tracking-wide text-white/80">Message</label>
                <textarea
                  id="message"
                  required
                  rows={2}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="contact-input contact-textarea mt-1 w-full resize-none rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm tracking-wide text-white placeholder-white/40 outline-none focus:border-white"
                  placeholder="How can we help?"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="contact-btn mt-1 rounded-full bg-brand-coral px-6 py-2 text-sm tracking-wide text-white"
              >
                Send Message
              </motion.button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
