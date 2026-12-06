import { experience } from './experience';
import { projects } from './projects';
import { programs } from './credentials';

export { experience, projects };
export { roles, getRole } from './roles';
export { education, programs, awards } from './credentials';

export const LENS_LABELS = {
  swe: 'Software Engineer',
  ba: 'Business Analyst',
  ae: 'Account Executive',
  personal: 'Personal',
};

export const LENS_ROLE_IDS = {
  swe: 'software-engineer',
  ba: 'business-analyst',
  ae: 'account-executive',
  personal: 'personal',
};

export const work = experience.filter((item) => item.kind === 'work');
export const leadership = experience.filter((item) => item.kind === 'leadership');
export const volunteer = experience.filter((item) => item.kind === 'volunteer');

const allItems = [...experience, ...projects, ...programs.map((p) => ({ ...p, kind: 'program' }))];

export const getItem = (slug) => allItems.find((item) => item.slug === slug);

export const detailPath = (slug) => `/portfolio/${slug}`;
