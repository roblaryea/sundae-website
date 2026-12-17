'use client';

import React from 'react';
import { trackCta, type CtaMetadata } from '@/lib/cta';
import { appendCampaign } from '@/lib/campaign';

interface ButtonBaseProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-light' | 'outline-ink' | 'ghost' | 'cta' | 'ink';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  trackingLabel?: string;
  trackingMetadata?: CtaMetadata;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  target?: never;
  rel?: never;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button: React.FC<ButtonProps> = (props) => {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    fullWidth = false,
    trackingLabel,
    trackingMetadata,
  } = props;

  const baseStyles = 'inline-flex items-center justify-center min-h-11 max-w-full whitespace-normal text-center font-semibold rounded-[10px] transition-colors duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF5C4D] focus-visible:ring-offset-[var(--navy-deep)]';

  const variants = {
    primary: 'sundae-action',

    // Secondary - subtle glass
    secondary: 'bg-[var(--surface-hover)] text-[var(--text-secondary)] border border-[var(--border-default)] hover:bg-[var(--surface-emphasis)] hover:text-[var(--text-primary)] hover:border-[var(--border-emphasis)] hover:-translate-y-0.5 active:translate-y-0',

    // Outline - clean border on dark
    outline: 'border border-[var(--border-emphasis)] text-[var(--text-secondary)] bg-transparent hover:border-[var(--border-emphasis)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]',

    // Outline Light - brighter for dark sections
    'outline-light': 'border border-[var(--border-emphasis)] text-[var(--text-primary)] bg-transparent hover:bg-[var(--surface-emphasis)] hover:border-[var(--text-muted)] active:bg-[var(--surface-subtle)]',

    // Outline Ink - theme-independent dark outline for warm cream surfaces (CTA bands)
    'outline-ink': 'border border-[rgba(26,20,15,0.28)] text-[var(--ink)] bg-transparent hover:bg-[rgba(26,20,15,0.06)] hover:border-[rgba(26,20,15,0.45)] active:bg-[rgba(26,20,15,0.10)]',

    // Ghost - subtle
    ghost: 'text-[var(--text-supporting)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]',

    cta: 'sundae-action',

    // Ink - solid warm-near-black; for primary actions placed on bright warm surfaces (closer)
    ink: 'bg-[var(--ink)] text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.55)] hover:-translate-y-1 active:translate-y-0',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm font-semibold gap-1.5',
    md: 'px-6 py-3 text-base font-semibold gap-2',
    lg: 'px-8 py-4 text-lg font-bold gap-2',
    xl: 'px-10 py-5 text-xl font-bold gap-3',
  };

  const disabledStyles = disabled
    ? 'opacity-40 cursor-not-allowed pointer-events-none'
    : '';

  const widthStyles = fullWidth ? 'w-full' : '';

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${widthStyles} ${className}`;

  if ('href' in props && props.href) {
    const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.currentTarget.href = appendCampaign(props.href);
      if (trackingLabel) trackCta(trackingLabel, trackingMetadata);
      props.onClick?.(event);
    };

    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={combinedClassName}
        onClick={handleClick}
        aria-disabled={disabled || undefined}
      >
        {children}
      </a>
    );
  }

  const { onClick, type = 'button' } = props as ButtonAsButton;
  const handleClick = () => {
    if (trackingLabel) trackCta(trackingLabel, trackingMetadata);
    onClick?.();
  };
  return (
    <button
      type={type}
      className={combinedClassName}
      onClick={handleClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
