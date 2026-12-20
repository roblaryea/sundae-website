'use client';

import buyerBodyCopy from '@/content/buyer-depth/workforce.json';

import { getOperatorAudienceCopy } from '@/lib/operatorAudienceCopy';

import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { CrewModulePage } from '@/components/crew/CrewModulePage';
import { PhoneCarousel } from '@/components/ui/PhoneCarousel';
import { CrewTimeOffMobile } from '@/components/crew/CrewTimeOffMobile';
import { CrewProfileMobile } from '@/components/crew/CrewProfileMobile';
import { CrewDocumentsMobile } from '@/components/crew/CrewDocumentsMobile';
import { peopleCopy } from '@/components/crew/moduleCopies';

import { getGeneratedLocalCopy, mergeGeneratedCopy } from '@/lib/generatedLocalCopy';
import { generatedLocalCopy } from '@/generated-locales/app_crew_people_page';

export default function Page() {
  const { locale } = useWebsiteI18n();
  const opening = getOperatorAudienceCopy(locale);
  const sourceOpeningCopy = getGeneratedLocalCopy(peopleCopy, generatedLocalCopy.copy, locale) ?? peopleCopy.en;
  const copy = { ...sourceOpeningCopy, description: opening.people };
  return (
    <CrewModulePage
      slug="people"
      copy={mergeGeneratedCopy(copy, buyerBodyCopy[locale as keyof typeof buyerBodyCopy].people)}
      heroVisual={
        <PhoneCarousel
          screenBg="var(--phone-bg)"
          time="3:00"
          screens={[
            <CrewTimeOffMobile key="timeoff" />,
            <CrewProfileMobile key="profile" />,
            <CrewDocumentsMobile key="documents" />,
          ]}
        />
      }
    />
  );
}
