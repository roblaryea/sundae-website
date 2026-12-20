'use client';

import buyerBodyCopy from '@/content/buyer-depth/workforce.json';

import { getOperatorAudienceCopy } from '@/lib/operatorAudienceCopy';

import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { CrewModulePage } from '@/components/crew/CrewModulePage';
import { PhoneCarousel } from '@/components/ui/PhoneCarousel';
import { CrewClockInMobile } from '@/components/crew/CrewClockInMobile';
import { CrewTimesheetMobile } from '@/components/crew/CrewTimesheetMobile';
import { timeAttendanceCopy } from '@/components/crew/moduleCopies';

import { getGeneratedLocalCopy, mergeGeneratedCopy } from '@/lib/generatedLocalCopy';
import { generatedLocalCopy } from '@/generated-locales/app_crew_time_attendance_page';

export default function Page() {
  const { locale } = useWebsiteI18n();
  const opening = getOperatorAudienceCopy(locale);
  const sourceOpeningCopy = getGeneratedLocalCopy(timeAttendanceCopy, generatedLocalCopy.copy, locale) ?? timeAttendanceCopy.en;
  const copy = { ...sourceOpeningCopy, description: opening.attendance };
  return (
    <CrewModulePage
      slug="time-attendance"
      copy={mergeGeneratedCopy(copy, buyerBodyCopy[locale as keyof typeof buyerBodyCopy].attendance)}
      heroVisual={
        <PhoneCarousel
          screenBg="var(--phone-bg)"
          time="5:18"
          screens={[<CrewClockInMobile key="clock" />, <CrewTimesheetMobile key="timesheet" />]}
        />
      }
    />
  );
}
