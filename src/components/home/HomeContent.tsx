'use client';

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import bodyCopy from '@/content/buyer-clarity/home.json';

import { useCta } from "@/lib/cta";
import { MockupFrame } from "@/components/ui/MockupFrame";
import { FadeUp } from "@/components/ui/PageAnimations";
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { HeroLiveDashboard } from "./HeroLiveDashboard";
import { SectionEcosystemStrip } from "./sections/SectionEcosystemStrip";
import { homeClosingCopy } from "./closerCopy";
import { heroDashboardCopy } from "./heroDashboardCopy";
import { SectionCrewSubstrate } from "./sections/SectionCrewSubstrate";
import { getHomeAboutAlignment } from '@/lib/homeAboutAlignment';
import { getCommercialCopy } from '@/lib/pricing/commercialCopy';

import { SectionPersonaSwitcher } from "./sections/SectionPersonaSwitcher";
import { SectionTrustStrip } from "./sections/SectionTrustStrip";

import type { RecoveryFigure } from '@/lib/recovery-figure';
import { getLocalizedPathname } from '@/lib/i18n';
import { ArrowUpRight } from 'lucide-react';
import { trackCta } from '@/lib/cta';

export default function HomeContent({ recoveryFigure }: { recoveryFigure: RecoveryFigure }) {
  const { messages, locale } = useWebsiteI18n();
  const alignment = getHomeAboutAlignment(locale);
  const home = { ...messages.home, titleTop: alignment.liveTitleTop, titleBottom: alignment.liveTitleBottom, subheadline: alignment.liveSupport };
  const deeper = bodyCopy[locale as keyof typeof bodyCopy];
  const platform = { ...home.platform, eyebrow: deeper.platformEyebrow, heading: deeper.platformTitle, description: deeper.platformDescription };
  const heroDash = heroDashboardCopy[locale as keyof typeof heroDashboardCopy] ?? heroDashboardCopy.en;
  const closing = homeClosingCopy[locale as keyof typeof homeClosingCopy] ?? homeClosingCopy.en;
  const [signoffBefore, signoffAfter] = closing.signoff.split('Sundae');
  const cta = useCta();

  return (
    <>
      <section id="chapter-overview" className="service-overview" aria-labelledby="pulse-title">
        <div className="service-overview-title">
          <h2 id="pulse-title" className="section-h2">
            {home.titleTop}{' '}<em data-live-shift-emphasis>{home.titleBottom}</em>
          </h2>
          <p>{home.subheadline}</p>
        </div>
        <div id="pulse-live" className="scroll-mt-24">
          <MockupFrame label={heroDash.frameLabel} glow={false} className="mockup-dark">
            <HeroLiveDashboard figure={recoveryFigure} />
          </MockupFrame>
        </div>
      </section>
      <div id="chapter-crew" className="scroll-mt-24">
        <SectionCrewSubstrate />
      </div>
      <section id="chapter-platform" aria-labelledby="platform-heading" className="service-directory">
        <header>
          <p className="eyebrow mb-4">{platform.eyebrow}</p>
          <h2 id="platform-heading" className="section-h2 mb-5">{platform.heading}</h2>
          <p className="body-lg">{platform.description}</p>
        </header>
        <div>
          {platform.layers.map((layer, i) => (
            <a key={layer.name} href={getLocalizedPathname(layer.href, locale)}
              onClick={() => trackCta('view_' + layer.name.toLowerCase().replace(/\s+/g, '_'), { page: '/home', section: 'platform' })}>
              <small aria-hidden>0{i + 1}</small>
              <span><strong>{layer.name}</strong>{layer.subtitle}</span>
              <ArrowUpRight className="rtl:-scale-x-100" aria-hidden size={20}/>
            </a>
          ))}
        </div>
      </section>
      <div id="chapter-moats" className="scroll-mt-24"><SectionPersonaSwitcher /></div>
      <div id="chapter-proof" className="scroll-mt-24">
        <SectionEcosystemStrip />
        <SectionTrustStrip />
      </div>
        <section
          id="chapter-cta"
          className="relative scroll-mt-24 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"

        >
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <FadeUp>
              <h2 className="section-h2 mb-8 break-words" >
                <span className="block">{closing.lead}</span>{' '}
                <span className="mt-2 block">{closing.benefit}</span>{' '}
                <span className="mt-2 block italic">{signoffBefore}<span className="service-accent">Sundae</span>{signoffAfter}</span>
              </h2>
              <div className="flex flex-col items-center">
                <BookDemoButton
                  variant="cta"
                  size="lg"
                  onClick={() => cta("/demo", "book_demo_footer_cta", { page: "/home" })}
                />
                <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {getCommercialCopy(locale).sampleWalkthrough}
                </p>
              </div>
            </FadeUp>
          </div>
        </section>
      </>
  );
}
