'use client'

import { PlatformOfferings } from '@/components/product/PlatformOfferings'

/** Shared Core/Crew hierarchy with practical links nested under each offering. */
export function SectionCrewSubstrate({ compact = false }: { compact?: boolean }) {
  return <PlatformOfferings compact={compact} />
}

export default SectionCrewSubstrate
