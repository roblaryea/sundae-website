'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import styles from './GuidanceLayout.module.css';

export function GuidanceReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reducedMotion ? { opacity: 1, y: 0 } : { opacity: [0.92, 1], y: [12, 0] }}
      viewport={{ once: true, margin: '0px 0px 100px 0px' }}
      transition={{ duration: reducedMotion ? 0 : 0.45 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GuidanceHero({ label, lead, emphasis, description, children, chapters, compactDescription = false }: {
  label: string; lead: string; emphasis: string; description: string; children: ReactNode; compactDescription?: boolean;
  chapters?: Array<{ id: string; title: string }>;
}) {
  return (
    <section data-guidance-hero className="border-b border-[var(--border-default)] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
      <div className={`mx-auto max-w-7xl ${chapters ? 'grid items-center gap-9 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-16' : ''}`}>
        <GuidanceReveal className="min-w-0">
          <p className="service-eyebrow mb-5">{label}</p>
          <h1 className="hero-h1 max-w-6xl font-display text-[var(--text-display)]">
            <span className="block">{lead}{' '}</span>
            <span className="brand-emphasis block">{emphasis}</span>
          </h1>
          <p className={`mt-7 max-w-2xl text-lg leading-relaxed text-[var(--text-supporting)] max-[400px]:mt-5 sm:text-xl ${compactDescription ? 'max-[400px]:text-base' : ''}`}>{description}</p>
          <div className="mt-8 flex max-w-2xl flex-col items-start gap-3 max-[400px]:mt-6 sm:flex-row sm:flex-wrap">{children}</div>
        </GuidanceReveal>
        {chapters && (
          <nav aria-label={label}>
            <ol className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
              {chapters.map(({ id, title }, index) => (
                <li key={id}>
                  <a href={'#' + id} className={`group ${styles.chapterLink} py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--service-accent)] lg:py-5`}>
                    <span aria-hidden="true" className="font-mono text-sm text-[var(--service-accent)]">{String(index + 1).padStart(2, '0')}</span>
                    {title}
                    <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-y-1">↓</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    </section>
  );
}

export function GuidanceClose({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section data-guidance-close className="border-t border-[var(--border-default)] bg-[var(--navy)] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
      <GuidanceReveal className="mx-auto max-w-7xl">
        <h2 className="section-h2 max-w-4xl font-display text-[var(--text-display)]">{title}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-supporting)]">{description}</p>
        <div className="mt-8">{children}</div>
      </GuidanceReveal>
    </section>
  );
}
