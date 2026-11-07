// Titles and dates: docs/content-sources/timeline.md (LinkedIn, confirmed by Nathan).
// Months are 1–12. `end: null` means present.

export type Org = 'coles' | 'westfield' | 'tabcorp' | 'alpha';

export interface Role {
  org: Org;
  title: string;
  start: [number, number];
  end: [number, number] | null;
}

// Oldest first.
export const roles: Role[] = [
  { org: 'alpha', title: 'UX Designer', start: [2012, 7], end: [2014, 12] },
  { org: 'tabcorp', title: 'Senior UX Designer', start: [2015, 1], end: [2016, 9] },
  { org: 'tabcorp', title: 'UX Design Lead', start: [2016, 9], end: [2017, 10] },
  { org: 'westfield', title: 'Senior Product Designer', start: [2017, 10], end: [2019, 12] },
  { org: 'westfield', title: 'Lead Product Designer, Westfield Direct', start: [2020, 1], end: [2021, 9] },
  { org: 'coles', title: 'Product Design Manager', start: [2021, 9], end: [2023, 8] },
  { org: 'coles', title: 'Group Design Manager', start: [2023, 8], end: [2024, 11] },
  { org: 'coles', title: 'Head of Design', start: [2024, 11], end: [2026, 9] },
  { org: 'coles', title: 'Head of Design and Product', start: [2026, 9], end: null },
];

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmt = ([y, m]: [number, number]) => `${MON[m - 1]} ${y}`;
export const range = (start: [number, number], end: [number, number] | null) =>
  `${fmt(start)} – ${end ? fmt(end) : 'Present'}`;
