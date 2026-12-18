'use client';

import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import styles from './Phone.module.css';
import { PhoneFrame } from './PhoneFrame';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { coreMobileShowcaseLocales } from '@/lib/coreMobileShowcaseLocales';
import { useReducedMotion } from 'framer-motion';
import accessibilityLabels from '@/content/accessibility-labels.json';

// Let a summary in one screen open the corresponding detail view.
const ScreenNavigation = createContext<(index: number) => void>(() => undefined);
export const usePhoneScreen = () => useContext(ScreenNavigation);

export function PhoneCarousel({
  screens,
  hint,
  time = '3:00',
  screenBg = '#020617',
  className = '',
}: {
  screens: ReactNode[];
  hint?: string;
  time?: string;
  screenBg?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const previous = active === 0 ? screens.length - 1 : active - 1;
  const next = active === screens.length - 1 ? 0 : active + 1;
  const multi = screens.length > 1;
  // Localized default for the "swipe for more" hint (overridable via the prop),
  // so every carousel — Crew + Core — matches the page language.
  const { locale } = useWebsiteI18n();
  const labels = accessibilityLabels[locale as keyof typeof accessibilityLabels];
  const reduceMotion = useReducedMotion();
  // WebKit and the server can choose different default digits for Bengali.
  const number = new Intl.NumberFormat(locale === 'bn' ? 'bn-u-nu-beng' : locale).format;
  const screenLabel = (index: number) => `${labels.screen} ${number(index + 1)} / ${number(screens.length)}`;
  const resolvedHint =
    hint ??
    coreMobileShowcaseLocales[locale as keyof typeof coreMobileShowcaseLocales]?.swipeHint ??
    'Swipe for more';

  const onScroll = () => {
    const el = ref.current;
    if (!el?.clientWidth) return;
    setActive(Math.max(0, Math.min(screens.length - 1, Math.round(Math.abs(el.scrollLeft) / el.clientWidth))));
  };
  const go = (i: number, immediate = false) => {
    const el = ref.current;
    if (el?.clientWidth) {
      const direction = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
      const instant = immediate || reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollTo({ left: Math.max(0, Math.min(screens.length - 1, i)) * el.clientWidth * direction, behavior: instant ? 'instant' : 'smooth' });
    }
  };

  return (
    <div className={className}>
      <PhoneFrame time={time} screenBg={screenBg}>
        <div
          ref={ref}
          data-phone-carousel
          onScroll={onScroll}
          onKeyDown={event => {
            // Nested screen content keeps its own scrolling and control keys.
            if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
            const current = Math.round(Math.abs(event.currentTarget.scrollLeft) / event.currentTarget.clientWidth);
            go(event.key === 'Home' ? 0 : event.key === 'End' ? screens.length - 1 : current + ((event.key === 'ArrowRight') !== rtl ? 1 : -1), true);
          }}
          role="region"
          tabIndex={0}
          aria-label={labels.productScreens}
          className={styles.track}
        >
          <ScreenNavigation.Provider value={index => {
            ref.current?.focus({ preventScroll: true });
            go(index);
          }}>
            {screens.map((s, i) => (
              <div
                key={i}
                role="group"
                aria-label={screenLabel(i)}
                tabIndex={i === active ? 0 : -1}
                inert={i !== active}
                className={styles.slide}
              >
                {s}
              </div>
            ))}
          </ScreenNavigation.Provider>
        </div>
      </PhoneFrame>
      {multi && (
        <>
          <div className={styles.controls}>
            <button className={styles.arrow} type="button" data-phone-previous
              aria-label={screenLabel(previous)} onClick={() => go(previous)}>
              <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <path d="M20 12H4m7-7-7 7 7 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className={styles.steps}>
              {screens.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  data-phone-screen={i + 1}
                  onClick={() => go(i)}
                  aria-label={screenLabel(i)}
                  aria-current={i === active ? 'true' : undefined}
                  className={styles.step}
                >
                  <span>{number(i + 1)}</span>
                </button>
              ))}
            </div>
            <button className={styles.arrow} type="button" data-phone-next
              aria-label={screenLabel(next)} onClick={() => go(next)}>
              <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <path d="M4 12h16m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className={styles.hint}>
            <span aria-live="polite" aria-atomic="true">{screenLabel(active)}</span>
            {' · '}{resolvedHint}
          </div>
        </>
      )}
    </div>
  );
}
