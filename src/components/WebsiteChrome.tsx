'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { parseWebsiteLocaleFromPathname } from '@/lib/i18n';
import { isProfileCardPath } from '@/lib/profileHandles';
import { StoryNextStep } from './product/StoryNextStep';
import { MotionConfig } from 'framer-motion';

/** Root layouts persist across client navigation, so chrome must follow the live route. */
export function WebsiteChrome({ children }: { children: ReactNode }) {
  const { pathname } = parseWebsiteLocaleFromPathname(usePathname());
  if (pathname === '/book' || pathname.startsWith('/book/') || isProfileCardPath(pathname)) {
    return <MotionConfig reducedMotion="user"><div id="main-content" className="min-h-screen">{children}</div></MotionConfig>;
  }
  return <MotionConfig reducedMotion="user">
    <header role="banner"><Navbar /></header>
    <main id="main-content" className="relative min-h-screen overflow-x-hidden" role="main">
      <Breadcrumbs className="site-container pt-20 pb-2" />
      {children}
      <StoryNextStep />
    </main>
    <Footer />
  </MotionConfig>;
}
