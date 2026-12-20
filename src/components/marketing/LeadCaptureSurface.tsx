'use client';

/**
 * Chooses between the classic lead form and guided booking for one lead
 * surface (/demo, /contact, /get-started). See `src/lib/leadConversation/variant.ts`.
 *
 * Guided by default. Explicit off and split settings remain available.
 * The current lead lives in memory when changing views.
 */
import dynamic from 'next/dynamic';
import { useState, useSyncExternalStore } from 'react';
import { LeadCaptureForm } from '@/components/marketing/LeadCaptureForm';
import type { ConversationState } from '@/lib/leadConversation/machine';
import type { LeadFormValues } from '@/lib/leadFields';
import type { PricingIntent } from '@/lib/pricingIntent';
import type { ConversationMode } from '@/lib/leadConversation/script';
import {
  classicIsCertainWithoutOverride,
  resolveLeadVariant,
  type LeadSurface,
  type LeadVariant,
} from '@/lib/leadConversation/variant';

const ConversationalLeadCapture = dynamic(() => import('@/components/marketing/ConversationalLeadCapture'), {
  ssr: false,
  loading: () => <PanelPlaceholder />,
});

export interface LeadCaptureSurfaceProps {
  surface: LeadSurface;
  mode: ConversationMode;
  ctaLabel: string;
  defaultMessage?: string;
  reassurance?: string;
  pricingIntent?: PricingIntent | null;
  workflowKey?: string | null;
  /** `x-vercel-ip-country`, read on the server. */
  suggestedCountryIso?: string | null;
  /** /demo: the classic form's section heading (guided booking has its own). */
  heading?: string;
  /** The page supplies its own introduction beside the booking panel. */
  embedded?: boolean;
}

// One decision per surface per page view. Cached so the snapshot stays stable
// and a first `split` assignment is written to the cookie exactly once.
const decided = new Map<LeadSurface, LeadVariant>();
const subscribeNever = () => () => {};

function useLeadVariant(surface: LeadSurface): LeadVariant | null {
  return useSyncExternalStore(
    subscribeNever,
    () => {
      const cached = decided.get(surface);
      if (cached) return cached;
      const variant = resolveLeadVariant(surface);
      decided.set(surface, variant);
      return variant;
    },
    // Server and hydration: classic when nothing can change it without a QA
    // override, otherwise wait for the client so no visitor sees a swap.
    () => (classicIsCertainWithoutOverride(surface) ? 'classic' : null),
  );
}

function PanelPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex h-[clamp(430px,65svh,720px)] w-full max-w-[560px] flex-col gap-6 rounded-3xl border border-[var(--border-default)] bg-[var(--navy)] p-5 max-sm:border-0 max-sm:bg-transparent"
    >
      <div className="flex items-center gap-3">
        <span className="size-8 rounded-lg bg-[var(--surface-emphasis)]" />
        <span className="h-3 w-2/5 rounded-full bg-[var(--surface-emphasis)]" />
      </div>
      <div className="h-20 w-4/5 rounded-2xl bg-[var(--surface-subtle)]" />
      <div className="mt-auto h-12 rounded-xl border border-[var(--border-default)]" />
    </div>
  );
}

export function LeadCaptureSurface(props: LeadCaptureSurfaceProps) {
  const { surface, mode, ctaLabel, defaultMessage, reassurance, pricingIntent, workflowKey, suggestedCountryIso, heading } = props;
  const variant = useLeadVariant(surface);
  const [view, setView] = useState<LeadVariant | null>(null);
  const [snapshot, setSnapshot] = useState<{ values: Partial<LeadFormValues>; state: ConversationState }>();
  const [formDraft, setFormDraft] = useState<LeadFormValues>();
  const [started, setStarted] = useState(false);

  if ((view ?? variant) === 'classic') {
    const form = (
      <LeadCaptureForm
        ctaLabel={ctaLabel}
        defaultMessage={defaultMessage}
        pricingIntent={pricingIntent ?? undefined}
        reassurance={reassurance}
        initialValues={snapshot?.values}
        onSwitchToGuided={!classicIsCertainWithoutOverride(surface) || snapshot ? (values, recorded) => {
          setStarted(recorded);
          setFormDraft(values);
          setView('guided');
        } : undefined}
        // Attribute either view to the initial choice and count the start once.
        analytics={{ variant: variant ?? 'classic', surface, startRecorded: started }}
      />
    );
    if (surface !== 'demo' || !heading) return form;
    // Same markup /demo always rendered around the classic form.
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-h2 text-[var(--text-primary)] mb-4">{heading}</h2>
        </div>
        {form}
      </div>
    );
  }

  const guided = (view ?? variant) === null ? <PanelPlaceholder /> : (
    <ConversationalLeadCapture
      mode={mode}
      surface={surface}
      ctaLabel={ctaLabel}
      defaultMessage={defaultMessage}
      pricingIntent={pricingIntent ?? null}
      workflowKey={workflowKey ?? null}
      suggestedCountryIso={suggestedCountryIso ?? null}
      layout={surface === 'demo' && !props.embedded ? 'demo' : undefined}
      initialVariant={variant ?? undefined}
      formDraft={formDraft}
      previous={snapshot}
      startRecorded={started}
      onSwitchToClassic={(values, state, recorded) => {
        setSnapshot({ values, state });
        setStarted(recorded);
        setView('classic');
      }}
    />
  );
  // /demo lays guided booking out in two columns, wider than the classic form.
  return surface === 'demo' && !props.embedded ? <div className="max-w-6xl mx-auto">{guided}</div> : guided;
}
