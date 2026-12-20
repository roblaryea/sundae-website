'use client';

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import bodyCopy from '@/content/buyer-clarity/home.json';
import operatorCopy from '@/content/operator-depth.json';
import openings from '@/content/operator-openings.json';

import { trackCta, useCta } from "@/lib/cta";
import { FadeUp } from "@/components/ui/PageAnimations";
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { HeroLiveDashboard } from "./HeroLiveDashboard";
import { SectionEcosystemStrip } from "./sections/SectionEcosystemStrip";
import { homeClosingCopy } from "./closerCopy";
import { SectionCrewSubstrate } from "./sections/SectionCrewSubstrate";
import { ConnectedPlatformStory } from '@/components/product/ConnectedPlatformStory';
import { CrewWorkflowOverview } from '@/components/product/CrewWorkflowOverview';
import { getHomeAboutAlignment } from '@/lib/homeAboutAlignment';
import { getCoreNavigation } from '@/lib/coreNavigation';
import { getCommercialCopy } from '@/lib/pricing/commercialCopy';

import { SectionPersonaSwitcher } from "./sections/SectionPersonaSwitcher";
import { SectionTrustStrip } from "./sections/SectionTrustStrip";

import type { RecoveryFigure } from '@/lib/recovery-figure';
import { getLocalizedPathname } from '@/lib/i18n';
import { ArrowUpRight } from 'lucide-react';

export default function HomeContent({ recoveryFigure }: { recoveryFigure: RecoveryFigure }) {
  const { messages, locale } = useWebsiteI18n();
  const alignment = getHomeAboutAlignment(locale);
  const deeper = bodyCopy[locale as keyof typeof bodyCopy];
  const depth = operatorCopy[locale as keyof typeof operatorCopy];
  const opening = openings[locale as keyof typeof openings];
  const commercial = getCommercialCopy(locale);
  const layers = getCoreNavigation(messages.navbar.pillars, locale);
  const descriptions: Record<string, string> = {
    '/product/pulse': deeper.contextLayers[0].why,
    '/product/benchmarking': deeper.contextLayers[2].why,
    '/product/watchtower': deeper.scenarioDimensions[2].body,
    '/product/intelligence': depth.intelligence,
    '/product/foresight': depth.foresight,
  };
  const closing = homeClosingCopy[locale as keyof typeof homeClosingCopy] ?? homeClosingCopy.en;
  const [signoffBefore, signoffAfter] = closing.signoff.split('Sundae');
  const cta = useCta();

  return (
    <>
      <div id="chapter-crew" className="scroll-mt-24">
        <SectionCrewSubstrate compact />
      </div>
      <ConnectedPlatformStory id="chapter-connected" />
      <section id="chapter-overview" className="service-overview" aria-labelledby="pulse-title">
        <div className="service-overview-title">
          <a className="service-pulse-link" href={getLocalizedPathname('/product/pulse', locale)}>
            Sundae Pulse <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
          </a>
          <h2 id="pulse-title" className="section-h2">
            {alignment.liveTitleTop}{' '}<em data-live-shift-emphasis>{alignment.liveTitleBottom}</em>
          </h2>
          <p>{alignment.liveSupport}</p>
        </div>
        <div id="pulse-live" className="scroll-mt-24">
          <HeroLiveDashboard figure={recoveryFigure} />
        </div>
      </section>
      <section id="chapter-platform" aria-labelledby="platform-heading" className="service-directory">
        <header>
          <p className="eyebrow mb-4">{deeper.platformEyebrow}</p>
          <h2 id="platform-heading" className="section-h2 mb-5">{deeper.platformTitle}</h2>
          <p className="body-lg">{deeper.platformDescription}</p>
          <div className="mt-8 border-t border-[var(--border-default)] pt-7">
            <h3 className="font-display text-2xl leading-tight text-[var(--text-primary)]">{deeper.workTitle}</h3>
            <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{deeper.workDescription}</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-supporting)]">{opening.compatibility}</p>
          </div>
        </header>
        <div>
          {layers.map((layer, i) => (
            <a key={layer.href} href={getLocalizedPathname(layer.href, locale)}
              onClick={() => trackCta('view_' + layer.name.toLowerCase().replace(/\s+/g, '_'), { page: '/home', section: 'platform' })}>
              <small aria-hidden>0{i + 1}</small>
              <span>
                <strong>{layer.name}</strong>
                {descriptions[layer.href] ?? layer.description}
                {layer.href === '/product/watchtower' && (
                  <span className="mt-1.5 block text-sm text-[var(--text-supporting)]">{commercial.watchtowerEligibility}</span>
                )}
              </span>
              <ArrowUpRight className="rtl:-scale-x-100" aria-hidden size={20}/>
            </a>
          ))}
        </div>
      </section>
      <CrewWorkflowOverview id="chapter-crew-workflow" />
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
            <h2 className="section-h2 mb-8 break-words">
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
                {commercial.sampleWalkthrough}
              </p>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
