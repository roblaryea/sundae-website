'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { ArrowUpRight, Play, RotateCcw, X } from 'lucide-react';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import words from '@/content/product-walkthroughs.json';
import { trackCta } from '@/lib/cta';
import { getLocalizedPathname, type WebsiteLocale } from '@/lib/i18n';
import { PRODUCT_WALKTHROUGHS_PATH, productWalkthroughs } from '@/lib/productWalkthroughs';
import styles from './SalesWalkthrough.module.css';

const film = productWalkthroughs.find(item => item.id === 'sales')!;
const duration = `${Math.floor(film.durationSeconds / 60)}:${String(film.durationSeconds % 60).padStart(2, '0')}`;
const closeLabels = {
  en: 'Close', ar: 'إغلاق', fr: 'Fermer', es: 'Cerrar', de: 'Schließen', nl: 'Sluiten',
  pt: 'Fechar', hi: 'बंद करें', ur: 'بند کریں', it: 'Chiudi', pl: 'Zamknij', tr: 'Kapat',
  'zh-Hans': '关闭', ja: '閉じる', ko: '닫기', id: 'Tutup', vi: 'Đóng', ro: 'Închide',
  sv: 'Stäng', bn: 'বন্ধ করুন', th: 'ปิด', ms: 'Tutup',
} satisfies Record<WebsiteLocale, string>;

export function SalesWalkthrough({ className, onOpenChange }: { className?: string; onOpenChange?: (open: boolean) => void }) {
  const { locale } = useWebsiteI18n();
  const copy = words[locale as keyof typeof words];
  const href = getLocalizedPathname(PRODUCT_WALKTHROUGHS_PATH, locale) + '#sales';
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dismiss = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [requested, setRequested] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = video.current;
    return () => player?.pause();
  }, [requested, failed]);

  function play() {
    // Keep playback inside the user gesture, including on mobile Safari.
    // Neither the poster nor the video is requested before this point.
    flushSync(() => {
      setRequested(true);
      setFailed(false);
    });
    // If autoplay is blocked the native controls remain usable.
    void video.current?.play().catch(() => {});
  }

  function open() {
    trackCta('home_sales_walkthrough');
    if (!dialog.current?.showModal) {
      window.location.assign(href);
      return;
    }
    dialog.current.showModal();
    onOpenChange?.(true);
    dismiss.current?.focus({ preventScroll: true });
    play();
  }

  return (
    <>
      <button
        type="button"
        ref={trigger}
        className={className}
        data-sales-film
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={open}
      >
        <Play size={16} fill="currentColor" aria-hidden />
        {locale === 'en' ? 'Watch the walkthrough' : copy.watch}
        <bdi dir="ltr">{duration}</bdi>
      </button>
      <dialog
        ref={dialog}
        id={id}
        data-sales-dialog
        className={styles.dialog}
        aria-labelledby={id + '-title'}
        aria-describedby={id + '-language'}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          onOpenChange?.(false);
          setRequested(false);
          setFailed(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className={styles.frame}>
          <div className={styles.head}>
            <h2 id={id + '-title'}>{copy.salesTitle}</h2>
            <button
              type="button"
              aria-label={closeLabels[locale as keyof typeof closeLabels]}
              ref={dismiss}
              data-sales-close
              onClick={() => dialog.current?.close()}
            >
              <X size={22} aria-hidden />
            </button>
          </div>
          {requested && (failed ? (
            <div className={styles.failure}>
              <p role="status">{copy.error}</p>
              <button type="button" onClick={play}><RotateCcw size={16} aria-hidden />{copy.retry}</button>
              <details>
                <summary>{copy.transcript}</summary>
                {film.transcript.map(paragraph => <p key={paragraph} lang="en" dir="ltr">{paragraph}</p>)}
              </details>
            </div>
          ) : (
            <video
              ref={video}
              data-native-video={film.id}
              aria-label={copy.salesTitle}
              src={film.source}
              poster={film.poster}
              width={1920}
              height={1080}
              controls
              playsInline
              tabIndex={0}
              onError={event => { event.currentTarget.pause(); setFailed(true); }}
            >
              <track kind="captions" src={film.captions} srcLang="en" label="English" default />
              <a href={film.source}>{copy.watch}</a>
            </video>
          ))}
          <div className={styles.foot}>
            <p id={id + '-language'}>{copy.language}</p>
            <Link href={href} prefetch={false} onClick={() => dialog.current?.close()}>
              {copy.label}<ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
