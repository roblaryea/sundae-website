import type { Example } from './operatingExamples';

/** One illustrative shift, shared by the platform introduction and homepage.
 * Cover arranged is a manager's staffing response, not a measured recovery. */
export const dinnerExample: Example = {
  title: 'How would you handle a busy dinner shift?',
  context: 'Market · Friday dinner · One server short',
  steps: [
    ['Core', '−12%', [['Planned covers', '100'], ['Seated', '88']], 'Core flags the gap during dinner. Noor checks the floor and sees a wait at the door despite empty tables.'],
    ['Crew', '1 gap', [['Planned servers', '5'], ['On the floor', '4']], 'Noor checks staff availability in Crew and agrees a change with a colleague who can cover the last seating.'],
    ['Core + Crew', '8 pm', [['Server added', '1'], ['Cover gap', '12']], 'Noor records the agreed staffing change in Crew, then reviews the next hour of covers in Core against the dinner plan. The effect still needs checking.'],
  ],
};
