'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { Button } from '@/components/ui/Button';
import { getLocalizedPathname, getWebsiteIntlLocale } from '@/lib/i18n';
import { getHomeAboutAlignment } from '@/lib/homeAboutAlignment';
import videoCopy from '@/content/product-walkthroughs.json';
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation';
import { cinematicIntroCopy } from './sections/cinematicIntroCopy';
import { recoveryLoopCopy } from './recoveryLoopCopy';
import { shiftCopy } from './shiftCopy';
import { ServiceTables } from './ServiceTables';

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

export function SectionCinematicIntro() {
  const { locale } = useWebsiteI18n();
  const brand = getHomeAboutAlignment(locale);
  const notes = shiftCopy[locale as keyof typeof shiftCopy];
  const { stages } = recoveryLoopCopy[locale as keyof typeof recoveryLoopCopy];
  const [step, select] = useState(0);
  const [paused, pause] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const visible = useInView(panel, { amount: 0.18 });
  const enabled = useSyncExternalStore(subscribe, canAnimate, onServer);
  const playing = enabled && !paused && visible;
  const times = [15, 19, 35];
  const labels = locale === 'en'
    ? ['Signal', 'Response', 'Review']
    : [stages[0], stages[2], stages[3]];
  const formatter = new Intl.DateTimeFormat(getWebsiteIntlLocale(locale), {
    hour: 'numeric', minute: '2-digit', timeZone: 'UTC',
  });
  const time = (index: number) => formatter.format(Date.UTC(2026, 0, 1, 19, times[index]));

  useEffect(() => {
    if (!playing) return;
    const video = film.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!connection?.saveData) void video?.play().catch(() => { /* Poster stays visible. */ });
    const timer = window.setInterval(() => select(current => (current + 1) % 3), 6400);
    return () => {
      window.clearInterval(timer);
      video?.pause();
    };
  }, [playing]);

  return (
    <section className="service-intro" aria-labelledby="brand-signature">
      <div className="service-copy">
        <p className="service-eyebrow">{brand.eyebrow}</p>
        <h1 id="brand-signature">
          <span data-brand-clause>{brand.primaryHeadline}</span>{' '}
          <span data-brand-clause>{brand.primaryTagline}</span>{' '}
          <em data-brand-clause>{brand.primaryOutcome}</em>
        </h1>
        <p className="service-summary">{locale === 'en'
          ? 'See where a shift is falling behind, assign the next step and check what changed across your restaurants.'
          : brand.primarySupport}</p>
        <div className="service-links">
          <Button href={getLocalizedPathname('/resources/product-walkthroughs', locale)} trackingLabel="home_sales_walkthrough">
            <Play size={16} fill="currentColor" aria-hidden />
            {locale === 'en' ? 'Watch the sales walkthrough' : videoCopy[locale as keyof typeof videoCopy].watch}
            <span className="tabular-nums" dir="ltr">0:43</span>
          </Button>
          <Button href={getLocalizedPathname('/demo', locale)} variant="ghost" trackingLabel="home_book_demo">
            {cinematicIntroCopy[locale as keyof typeof cinematicIntroCopy].cta} <ArrowRight size={18} className="rtl:rotate-180" aria-hidden />
          </Button>
        </div>
      </div>
      <figure ref={panel} className="shift-story" data-shift={step}>
        <div className="shift-film">
          <video ref={film} aria-hidden muted loop playsInline preload="none" poster="/videos/closer-room-poster.jpg" disablePictureInPicture>
            <source src="/videos/closer-room.webm" type="video/webm" />
            <source src="/videos/closer-room.mp4" type="video/mp4" />
          </video>
          {enabled && <button type="button" className="shift-pause" onClick={() => pause(!paused)} aria-label={paused ? notes[4] : notes[3]}>
            {paused ? <Play aria-hidden size={17} /> : <Pause aria-hidden size={17} />}
          </button>}
        </div>
        <figcaption>
          <div className="shift-info">
            <div>
              <p className="service-eyebrow"><bdi>{time(step)}</bdi> &nbsp;/&nbsp; {step === 1 ? 'Crew' : 'Pulse'}</p>
              <div className="shift-notes" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
                {times.map((minute, i) => <p key={minute} aria-hidden={i !== step}>{notes[i]}</p>)}
              </div>
            </div>
            <ServiceTables step={step} />
          </div>
          <div className="shift-controls" role="group" aria-label={recoveryLoopCopy[locale as keyof typeof recoveryLoopCopy].loopTitle}>
            {labels.map((label, i) => (
              <button key={i} type="button" aria-pressed={step === i}
                onClick={() => { pause(true); select(i); }}>
                <span>{label}</span><bdi>{time(i)}</bdi>
              </button>
            ))}
          </div>
          <p className="shift-caption">{operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand.illustrationDisclosure}</p>
        </figcaption>
      </figure>
    </section>
  );
}
