'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { Button } from '@/components/ui/Button';
import { getLocalizedPathname } from '@/lib/i18n';
import { getHomeAboutAlignment } from '@/lib/homeAboutAlignment';
import type { RecoveryFigure } from '@/lib/recovery-figure';
import { SalesWalkthrough } from './SalesWalkthrough';
import { cinematicIntroCopy } from './sections/cinematicIntroCopy';
import { RecoveryLoop } from './RecoveryLoop';
import { shiftCopy } from './shiftCopy';


function subscribe(notify: () => void) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  preference.addEventListener('change', notify);
  document.addEventListener('visibilitychange', notify);
  return () => {
    preference.removeEventListener('change', notify);
    document.removeEventListener('visibilitychange', notify);
  };
}
const canAnimate = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden;
const onServer = () => false;

export function SectionCinematicIntro({ recoveryFigure }: { recoveryFigure?: RecoveryFigure }) {
  const { locale } = useWebsiteI18n();
  const brand = getHomeAboutAlignment(locale);
  const notes = shiftCopy[locale as keyof typeof shiftCopy];
  const [step, select] = useState(0);
  const [paused, pause] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const visible = useInView(panel, { amount: 0.18 });
  const enabled = useSyncExternalStore(subscribe, canAnimate, onServer);
  const [watching, setWatching] = useState(false);
  const [hoveringExample, setHoveringExample] = useState(false);
  const playing = enabled && !paused && visible && !watching && !hoveringExample;
  useEffect(() => {
    if (!playing) return;
    const video = film.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!connection?.saveData) void video?.play().catch(() => { /* Poster stays visible. */ });
    const timer = window.setInterval(() => select(current => (current + 1) % 5), 4800);
    return () => {
      window.clearInterval(timer);
      video?.pause();
    };
  }, [playing]);

  return (
    <section ref={panel} className="service-intro" aria-labelledby="brand-signature" data-recovery-stage={step}
      onFocusCapture={event => {
        // Keep a stage steady while its controls have keyboard focus. Opening
        // and closing the walkthrough preserves the prior background play state.
        if ((event.target as HTMLElement).closest('.service-visual')) pause(true);
      }}>
      <div className="service-lead">
        <div className="service-copy">
          <p className="service-eyebrow">{brand.eyebrow}</p>
          <h1 id="brand-signature">
            <span data-brand-clause>{brand.primaryHeadline}</span>{' '}
            <span data-brand-clause>{brand.primaryTagline}</span>{' '}
            <em data-brand-clause>{brand.primaryOutcome}</em>
          </h1>
          <p className="service-summary">{brand.primarySupport}</p>
          <div className="service-links">
            <Button href={getLocalizedPathname('/demo', locale)} trackingLabel="home_book_demo">
              {cinematicIntroCopy[locale as keyof typeof cinematicIntroCopy].cta} <ArrowRight size={18} className="rtl:rotate-180" aria-hidden />
            </Button>
            <SalesWalkthrough onOpenChange={setWatching} className="service-watch" />
          </div>
        </div>
        <div className="service-visual"
          onPointerEnter={event => { if (event.pointerType === 'mouse') setHoveringExample(true); }}
          onPointerLeave={() => setHoveringExample(false)}>
          <div className="service-scene" aria-hidden="true">
            <video ref={film} aria-hidden muted loop playsInline preload="none" poster="/videos/closer-room-poster.jpg" disablePictureInPicture>
              <source src="/videos/closer-room.webm" type="video/webm" />
              <source src="/videos/closer-room.mp4" type="video/mp4" />
            </video>
          </div>
          <RecoveryLoop playing={playing} figure={recoveryFigure} step={step} onSelect={index => {
            pause(true);
            select(index);
          }} />
        </div>
      </div>
      {enabled && (
        <button type="button" data-recovery-play aria-label={paused ? notes[4] : notes[3]} onClick={() => pause(current => !current)}>
          {paused ? <Play size={15} fill="currentColor" aria-hidden /> : <Pause size={15} fill="currentColor" aria-hidden />}
        </button>
      )}
    </section>
  );
}
