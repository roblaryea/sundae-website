/** Fictional training data for the English product examples. No customer metrics. */
export interface Example {
  title: string
  context: string
  sources?: string[]
  percentiles?: { step: number; minutes: number[]; observed: number }
  // control, headline, supporting measures, explanation
  steps: [string, string, [string, string][], string][]
}

export const examples = {
  'multi-location-groups': {
    title: 'Dinner sales vs peer median', context: 'Friday · Comparable high-street restaurants',
    steps: [
      ['01 · Park', '+8%', [['Park', '$5,400'], ['Peers', '$5,000']], 'A higher check lifted dinner sales. Eva will review the drinks mix at the Monday meeting.'],
      ['02 · Harbour', '−2%', [['Harbour', '$4,900'], ['Peers', '$5,000']], 'Two fewer covers at $50 each explain the gap. Sam will check cancellations.'],
      ['03 · Market', '−12%', [['Market', '$4,400'], ['Peers', '$5,000']], 'Twelve fewer covers at $50 each explain the gap. Noor will check the late seating window before Friday.'],
    ],
  },
  franchises: {
    title: 'Closing checks by franchise', context: 'June · One standard across three units',
    steps: [
      ['01 · Park', '100%', [['On time', '30 / 30'], ['Missed', '0']], 'The operator sees the completion rate. The franchisee can open the records for Park.'],
      ['02 · Market', '90%', [['On time', '27 / 30'], ['Missed', '3']], 'The franchisee can check the three missing logs for Market. The operator compares the rate across units.'],
      ['03 · Harbour', '80%', [['On time', '24 / 30'], ['Missed', '6']], 'The regional lead asks the Harbour manager to review weekend closes and recheck compliance next month.'],
    ],
  },
  'cloud-kitchens': {
    title: 'What stays in the kitchen?', context: 'Friday dinner · Revenue after listed channel costs',
    steps: [
      ['Ember · App', '$680', [['Gross sales', '$1,000'], ['Commission', '−$250'], ['Packaging', '−$70']], 'Ember keeps 68% before food, delivery, labor and overhead. Compare the same sales through direct orders.'],
      ['Ember · Direct', '$900', [['Gross sales', '$1,000'], ['Payment fees', '−$30'], ['Packaging', '−$70']], 'Ember keeps 90% before food, delivery, labor and overhead. Check delivery cost before changing channel mix.'],
      ['Olive · App', '$520', [['Gross sales', '$800'], ['Commission', '−$200'], ['Packaging', '−$80']], 'Olive keeps 65% before food, delivery, labor and overhead. Review packaging cost per order.'],
      ['Olive · Direct', '$696', [['Gross sales', '$800'], ['Payment fees', '−$24'], ['Packaging', '−$80']], 'Olive keeps 87% before food, delivery, labor and overhead. Confirm fulfillment costs before reallocating orders.'],
    ],
  },
  'hospitality-operators': {
    title: 'One hotel, three service windows', context: 'Saturday · Staffing review',
    steps: [
      ['Breakfast', '07–10', [['Planned hours', '24'], ['Worked hours', '24']], 'Breakfast matched the plan across the three-hour window. No change requested.'],
      ['Lobby bar', '17–21', [['Planned hours', '16'], ['Worked hours', '20']], 'An event added four hours. Review the conference schedule before approving next Saturday’s roster.'],
      ['Room service', '21–23', [['Planned hours', '6'], ['Worked hours', '6']], 'The late team met the plan. Check service times before moving anyone to the lobby.'],
    ],
  },
  'regional-managers': {
    title: 'Where does the district need help?', context: 'Friday 5 June · Dinner vs plan',
    steps: [
      ['01 · Park', '+6%', [['Sales', '$5,300'], ['Plan', '$5,000']], 'Eva will share Park’s booking mix with the district on Monday 8 June.'],
      ['02 · Harbour', '0%', [['Sales', '$5,000'], ['Plan', '$5,000']], 'Sam will check whether the second seating held its pace on Monday 8 June.'],
      ['03 · Market', '−12%', [['Sales', '$4,400'], ['Plan', '$5,000']], 'Noor will inspect the missed second seating by Monday 8 June. Review the revised schedule on Friday 12 June.'],
    ],
  },
  'finance-teams': {
    title: 'What moved contribution?', context: 'June vs budget · Sales less food and labor',
    steps: [
      ['Sales', '+$2,000', [['Actual', '$52,000'], ['Budget', '$50,000']], 'Sales exceeded budget. Check how much of that gain remained after direct costs.'],
      ['Costs', '+$3,200', [['Extra labor', '$2,400'], ['Extra food', '$800']], 'Food and labor together cost $3,200 more than budget. Both amounts use the same June period.'],
      ['Contribution', '−$1,200', [['Actual', '$13,800'], ['Budget', '$15,000']], 'The $2,000 sales gain covered only part of the $3,200 in additional costs. Review labor before adjusting the forecast.'],
    ],
  },
  'marketing-teams': {
    title: 'Did the dinner offer pay back?', context: 'Four Fridays vs the previous four · Park',
    steps: [
      ['Spend', '$600', [['Media', '$480'], ['Creative', '$120']], 'Park promoted the Friday dinner menu for four weeks. Compare the same service window.'],
      ['Covers', '+50', [['Offer period', '450'], ['Prior period', '400']], 'Fifty more diners visited during the offer. The change could also reflect events or seasonal demand.'],
      ['Break-even', '30 covers', [['Spend', '$600'], ['Per cover', '$20']], 'At $20 contribution per extra diner, 30 incremental covers cover the campaign. Verify attribution before scaling.'],
    ],
  },
  'c-suite-executives': {
    title: 'Where did the portfolio lose ground?', context: 'June · Three restaurants vs plan',
    steps: [
      ['Portfolio', '−$6,000', [['Park + Harbour', '+$2,000'], ['Market', '−$8,000']], 'The operations director needs a plan for Market before authorizing additional weekend spend.'],
      ['Market', '−160 covers', [['Actual', '840'], ['Plan', '1,000']], 'At $50 per cover, the 160 missing diners explain the $8,000 gap. Review late bookings first.'],
      ['Next review', '8 July', [['Owner', 'COO'], ['Location', 'Market']], 'Compare the next four seating windows to the June baseline before extending the trial across the portfolio.'],
    ],
  },
  'technology-teams': {
    title: 'Trace a sales total to its source', context: 'Park · POS sync · Read-only connection',
    steps: [
      ['Source', '19:00', [['Closed tickets', '120'], ['Pending', '3']], 'The connector reads closed tickets. Pending checks stay out of the completed sales total.'],
      ['Validation', '19:05', [['Accepted', '119'], ['Held', '1']], 'One ticket lacks a location identifier. The integration owner reviews the mapping before retrying.'],
      ['Sales', '$5,950', [['Tickets', '119'], ['Average', '$50']], 'The authorized manager sees the accepted total for Park and the time of the refresh. One ticket remains unresolved.'],
    ],
  },
  'hr-teams': {
    title: 'Where is overtime building up?', context: 'Park · Closing team · Two consecutive weeks',
    steps: [
      ['Week one', '12 hours', [['Overtime', '12 h'], ['Friday close', '8 h']], 'Friday accounted for two thirds of overtime. HR asks the manager to review demand and availability.'],
      ['Roster', '2 shifts', [['Later starts', '2'], ['Hours shifted', '8 h']], 'Two available team members agree to start four hours later. The manager checks rest periods before publishing.'],
      ['Week two', '5 hours', [['Prior week', '12 h'], ['Change', '−7 h']], 'HR compares hours and service levels before retaining the change. Two weeks alone cannot establish cause.'],
    ],
  },
} satisfies Record<string, Example>

export type SolutionId = keyof typeof examples
