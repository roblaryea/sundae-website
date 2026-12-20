import type { Example } from './operatingExamples'

export const productExamples = {
  core: {
    title: 'Why did Market miss its dinner plan?', context: 'Market · Friday · 6–9 pm',
    steps: [
      ['Sales', '−$600', [['Plan', '$5,000'], ['Actual', '$4,400']], 'Market closed 12% below plan. Check whether fewer guests came in or each guest spent less.'],
      ['Covers', '−12', [['Plan', '100'], ['Actual', '88']], 'The average check held at $50. The 12 missing covers account for the $600 gap.'],
      ['Next step', '8 pm', [['Owner', 'Noor'], ['Review', 'Friday']], 'Most of the shortfall fell in the last hour. Noor will compare reservations and walk-ins before changing the roster.'],
    ],
  },
  watchtower: {
    title: 'Will the concert change dinner demand?', context: 'Market · Friday 12 June · Venue calendar',
    steps: [
      ['Event', '8 pm', [['Doors open', '7 pm'], ['Walk to venue', '8 min']], 'The venue lists a Friday show. Check the four previous concert nights before adding a shift.'],
      ['Forecast', '120 covers', [['Typical Friday', '100'], ['Concert mean', '120']], 'Past concert nights averaged 20 more diners. Hold one additional server on standby until bookings firm up.'],
      ['Actual', '112 covers', [['Forecast', '120'], ['Difference', '−8']], 'The POS recorded 112 diners. Use the observed count alongside staffing and wait times at the next review.'],
    ],
  },
  intelligence: {
    sources: [
      'Market · POS closed checks · Noon–3 pm. On 5 June, 100 covers × $25 = $2,500. On 12 June, 88 covers × $25 = $2,200.',
      'Park · POS closed checks · Noon–3 pm. On 5 June, 100 covers × $25 = $2,500. On 12 June, 100 covers × $24 = $2,400.',
    ],
    title: 'Why was lunch down on Friday?', context: 'Ask Sundae · Friday 12 June vs 5 June · Noon–3 pm',
    steps: [
      ['Market', '−$300', [['Prior lunch', '$2,500'], ['Latest lunch', '$2,200']], 'The average check held at $25. Market served 88 diners instead of 100. Check reservations before drawing a conclusion.'],
      ['Park', '−$100', [['Prior lunch', '$2,500'], ['Latest lunch', '$2,400']], 'Park served 100 diners on both Fridays. Average spend fell from $25 to $24. Check the order mix.'],
    ],
  },
  recovery: {
    title: 'What did a packaging change save?', context: 'Market · June vs May · Same order mix',
    steps: [
      ['Detect', '$200', [['Orders', '1,000'], ['Potential per order', '$0.20']], 'Estimated monthly opportunity if packaging cost drops from $1.20 to $1 per order.'],
      ['Decide', '1 June', [['Owner', 'Noor'], ['Review', '30 June']], 'Noor will trial the lower-cost packaging on delivery orders and monitor damage reports.'],
      ['Execute', '1,000', [['Trial orders', '800'], ['Original packs', '200']], 'The team used existing stock for 200 orders. Only 800 used the new packaging.'],
      ['Measure', '$160', [['Baseline cost', '$1,200'], ['Actual cost', '$1,040']], 'At equal volume, 800 packs at $1 and 200 at $1.20 cost $1,040. The observed saving is $40 below the estimate.'],
      ['Learn', '$0.16', [['Per order', '$0.16'], ['Original target', '$0.20']], 'Check damage reports and refunds before expanding the trial. The comparison covers the packaging line alone.'],
    ],
  },
  benchmarking: {
    percentiles: { step: 1, minutes: [9, 11, 14], observed: 12 },
    title: 'Is a 12-minute ticket time unusual?', context: 'Dinner · Comparable full-service restaurants',
    steps: [
      ['Peer set', '24 peers', [['Format', 'Casual dining'], ['Window', '6–9 pm']], 'Compare the same service window and restaurant format. Verify that the selected locations record ticket time consistently.'],
      ['Percentiles', '12 min', [['25th percentile', '9 min'], ['Median', '11 min'], ['75th percentile', '14 min']], 'The kitchen sits one minute above the peer median. Inspect the busiest hour before changing the process.'],
      ['Small sample', 'No rank', [['Scope', 'One street'], ['Coverage', 'Too narrow']], 'When too few comparable peers qualify, avoid a ranking. Broaden the area or use the location’s own history.'],
    ],
  },
  foresight: {
    title: 'How many servers might dinner need?', context: 'Market · One dinner seating · 20 covers per server',
    steps: [80, 100, 120, 140].map((covers): Example['steps'][number] => [
      covers + ' covers', Math.ceil(covers / 20) + ' servers',
      [['Original forecast', '100 covers'], ['Change', (covers > 100 ? '+' : '') + (covers / 20 - 5) + ' staff']],
      'Assume one seating and round up. If demand rises by 10 covers, plan for ' + Math.ceil((covers + 10) / 20) + ' servers. Confirm the table mix and each section’s capacity.',
    ]),
  },
  'cross-intelligence': {
    title: 'Did longer waits follow the roster change?', context: 'Market · Saturday dinner · Four weeks',
    steps: [
      ['Before', '8 min', [['Servers', '6'], ['Covers', '120']], 'With six servers and 120 diners, median wait time was eight minutes.'],
      ['After', '13 min', [['Servers', '5'], ['Covers', '135']], 'The median rose five minutes, while the room served 15 more guests with one fewer server.'],
      ['Review', '27 covers', [['Per server now', '27'], ['Previously', '20']], 'Demand and staffing both changed. Compare services with similar cover counts before attributing the longer wait to staffing.'],
    ],
  },
  crew: {
    title: 'What happens after a shift changes?', context: 'Market · Friday close · Manager and team views',
    steps: [
      ['Schedule', '5–10 pm', [['Manager', 'Publish'], ['Team', 'Confirm']], 'Noor assigns the dinner shift. Alex reviews the new time on the phone.'],
      ['Handover', '10:15 pm', [['Scheduled', '5 h'], ['Recorded', '5 h 15 min']], 'Alex stays to finish the close and records a handover note. Noor checks the extra 15 minutes.'],
      ['Pay review', '5 h 15 min', [['Manager', 'Approved'], ['Payroll', 'Review']], 'The approved time goes to payroll for review under the location’s pay rules.'],
    ],
  },
  scheduling: {
    title: 'Who can cover Friday dinner?', context: 'Market · 5–10 pm · Draft schedule',
    steps: [
      ['Review', '1 gap', [['Needed', '5 servers'], ['Available', '4 servers']], 'An approved absence leaves an uncovered shift. Noor checks availability and weekly hours.'],
      ['Publish', '5 servers', [['Manager', 'Noor'], ['Added', 'Alex']], 'Noor assigns Alex, checks for conflicts and publishes the updated schedule.'],
      ['Response', '5–10 pm', [['Employee', 'Alex'], ['Location', 'Market']], 'Alex reviews the change on the phone and confirms the dinner shift with Noor.'],
    ],
  },
  'time-attendance': {
    title: 'How does a missing clock-out reach payroll?', context: 'Market · Week ending 14 June',
    steps: [
      ['Flag', '1 gap', [['Clock-in', '5 pm'], ['Clock-out', 'Missing']], 'Alex reports the missed punch. The shift stays open for review.'],
      ['Correct', '5 hours', [['Clock-out', '10 pm'], ['Other shifts', '30 h']], 'Noor confirms the finish time with Alex and records the correction.'],
      ['Approve', '35 hours', [['Reviewed', '35 h'], ['Unresolved', '0']], 'Noor approves the corrected week. Payroll can now review the recorded hours.'],
    ],
  },
  payroll: {
    title: 'Is this pay run ready for export?', context: 'One location · Confirm country and provider support',
    steps: [
      ['Calculate', '24 staff', [['Complete', '23'], ['Exception', '1']], 'A missing time entry needs review before the manager finalizes hours.'],
      ['Review', '35 hours', [['Recorded', '30 h'], ['Correction', '+5 h']], 'The manager checks the time correction and approves it. Payroll recalculates the affected record.'],
      ['Export', '24 staff', [['Reviewed', '24'], ['Open items', '0']], 'Confirm the country rules, export format and provider connection before releasing the file.'],
    ],
  },
  people: {
    title: 'Who can review a document update?', context: 'Market · Sample permissions for onboarding',
    steps: [
      ['Employee', 'Alex', [['Own profile', 'Edit'], ['Team files', 'Restricted']], 'Alex submits an updated document from the personal profile.'],
      ['Manager', '1 update', [['Task status', 'View'], ['Document', 'Restricted']], 'The manager sees an outstanding check. Access to the document is reserved for HR in this example.'],
      ['HR', 'Reviewed', [['Document', 'Verified'], ['Task', 'Complete']], 'An authorized reviewer verifies the document and closes the onboarding task.'],
    ],
  },
  'people-intelligence': {
    title: 'Which shifts need a coverage review?', context: 'Market · Team attendance · 1–28 June',
    steps: [
      ['Pattern', '6 gaps', [['Friday closes', '4'], ['Other shifts', '2']], 'Four of the six staffing gaps occurred at Friday close. Review the team schedule before inferring a cause.'],
      ['Evidence', '4 weeks', [['Planned shifts', '120'], ['Covered', '114']], 'Compare published shifts with attendance records and approved absences. Check for missing clock entries.'],
      ['Manager review', '2 shifts', [['Owner', 'Noor'], ['Review', '12 July']], 'Noor checks availability and trials additional cover on two Fridays. Review service levels before extending the change.'],
    ],
  },
} satisfies Record<string, Example>
