'use client';

import type { ReactNode } from 'react';
import styles from './Phone.module.css';

export function PhoneFrame({
  children,
  time = '7:42',
  glow = true,
  screenBg = '#0F0B08',
  className = '',
}: {
  children: ReactNode;
  time?: string;
  glow?: boolean;
  screenBg?: string;
  className?: string;
}) {
  return (
    <div className={`${styles.device} ${className}`} data-lifted={glow}>
      <div className={styles.glass} style={{ background: screenBg }}>
        <div className={styles.status} dir="ltr" aria-hidden="true">
          <span>{time}</span>
          <span className={styles.camera} />
          <svg width="52" height="12" viewBox="0 0 52 12" fill="currentColor">
            <rect x="0" y="7" width="2.4" height="4" rx=".7" />
            <rect x="3.4" y="5" width="2.4" height="6" rx=".7" />
            <rect x="6.8" y="3" width="2.4" height="8" rx=".7" />
            <rect x="10.2" y="1" width="2.4" height="10" rx=".7" />
            <path d="M16 4q6-6 12 0m-10 2q4-4 8 0m-6 2q2-2 4 0" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="22" cy="10" r="1.1" />
            <rect x="32" y="1.5" width="17" height="9" rx="2.5" fill="none" stroke="currentColor" opacity=".6" />
            <rect x="33.5" y="3" width="13" height="6" rx="1" />
            <rect x="50.4" y="4.5" width="1.3" height="3" rx=".6" opacity=".6" />
          </svg>
        </div>
        {children}
        <div className={styles.home} aria-hidden="true" />
      </div>
    </div>
  );
}
