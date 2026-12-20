'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Expand } from 'lucide-react'
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { getLocalizedPathname } from '@/lib/i18n'
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation'
import workflowProofCopy from '@/content/workflow-proof.json'
import copy from '@/content/buyer-clarity/crew.json'
import tasks from '../../../public/images/product/native-2026-11-16/tasks.png'
import logbook from '../../../public/images/product/native-2026-11-16/logbook.png'
import tips from '../../../public/images/product/native-2026-11-16/tips.png'
import s from './CrewHub.module.css'

const views = [
  { key: 'tasks', image: tasks, href: '/restaurant-task-management' },
  { key: 'logbook', image: logbook, href: '/restaurant-logbook' },
  { key: 'tips', image: tips, href: '/restaurant-tip-management' },
] as const

export function WorkflowGallery() {
  const { locale } = useWebsiteI18n()
  const [index, select] = useState(0)
  const { key, image, href } = views[index]
  const labels = operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links
  const proof = workflowProofCopy[locale as keyof typeof workflowProofCopy]
  const buyer = copy[locale as keyof typeof copy]
  return (
    <section id="crew-workflows" className={s.gallery} data-crew-gallery aria-labelledby="crew-workflows-title">
      <div className={s.wrap}>
        <div className={s.galleryIntro}>
          <div>
            <p className={s.kicker}>{proof.eyebrow}</p>
            <h2 className="section-h2" id="crew-workflows-title">{buyer.retiresTitle}</h2>
          </div>
          <p className={s.lede}>{buyer.retiresDescription}</p>
        </div>
        <div className={s.galleryBody}>
          <div className={s.controls} role="group" aria-label={proof.eyebrow}>
            {views.map(({ key }, i) => (
              <button type="button" key={key} aria-pressed={index === i} onClick={() => select(i)} aria-controls="crew-view">
                <span>{labels[key]}</span>
                <span>{proof[key]}</span>
              </button>
            ))}
          </div>
          <figure id="crew-view" data-native-proof={key} data-crew-hero-proof>
            <p className={s.caption} aria-live="polite">{proof[key]}</p>
            <a className={s.capture} target="_blank" rel="noreferrer" href={'/images/product/native-2026-11-16/' + key + '.png'}>
              <Image key={key} src={image} alt={proof[key]} sizes="(min-width: 1280px) 800px, (min-width: 900px) 60vw, 94vw" />
              <span><Expand size={16} aria-hidden />{proof.openImage}</span>
            </a>
            <figcaption>
              <p>{proof.disclosure}</p>
              <Link href={getLocalizedPathname(href, locale)}>{labels[key]}<ArrowUpRight size={18} aria-hidden className="rtl:-scale-x-100" /></Link>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
