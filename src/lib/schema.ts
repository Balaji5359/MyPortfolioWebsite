import type { SectionKey } from '@/data/types';

export type FieldType = 'text' | 'textarea' | 'list' | 'tags' | 'image' | 'images' | 'video' | 'links' | 'pairs' | 'checkbox' | 'select';
export interface Field { key: string; label: string; type: FieldType; options?: string[]; help?: string; pair?: [string, string]; dynamic?: 'parents'; labels?: Record<string, string> }

const T = (key: string, label: string, help?: string): Field => ({ key, label, type: 'text', help });
const base = {
  title: T('title', 'Title'),
  subtitle: T('subtitle', 'Subtitle'),
  org: T('org', 'Organisation'),
  date: T('date', 'Date / period'),
  location: T('location', 'Location'),
  category: T('category', 'Category'),
  description: { key: 'description', label: 'Description', type: 'textarea' } as Field,
  points: { key: 'points', label: 'Bullet points', type: 'list', help: 'One per line' } as Field,
  tags: { key: 'tags', label: 'Tags', type: 'tags', help: 'Comma separated' } as Field,
  image: { key: 'image', label: 'Logo / main image', type: 'image' } as Field,
  images: { key: 'images', label: 'Photos', type: 'images' } as Field,
  video: { key: 'video', label: 'Video', type: 'video' } as Field,
  links: { key: 'links', label: 'Links', type: 'links' } as Field,
  featured: { key: 'featured', label: 'Featured (shown first / highlighted)', type: 'checkbox' } as Field,
  hidden: { key: 'hidden', label: 'Hide from site', type: 'checkbox' } as Field,
};
const b = base;

export const itemFields: Partial<Record<SectionKey, Field[]>> = {
  research: [
    { key: 'parent', label: 'Belongs to project', type: 'select', dynamic: 'parents', help: 'Leave empty for a project; pick a project for a workstream' },
    b.title, b.subtitle, b.org, b.date, b.category, b.description, b.points, { key: 'tags', label: 'Tags / partners', type: 'tags', help: 'Comma separated' }, b.images, b.links, b.hidden],
  phd: [b.date, b.title, b.description, { key: 'status', label: 'Status', type: 'select', options: ['done', 'current', 'next'] }, b.hidden],
  publications: [
    { key: 'category', label: 'Type', type: 'select', options: ['Publication', 'Conference', 'Training'] },
    b.title, T('subtitle', 'Authors / role'), T('org', 'Venue, journal or organiser'), T('date', 'Date / year'), b.location,
    { key: 'status', label: 'Status', type: 'select', options: ['Published', 'Accepted', 'Under review', 'In preparation', 'Presented', 'Attended', 'Completed'] },
    { key: 'description', label: 'Abstract / note', type: 'textarea' }, b.points, b.tags, b.images, b.links, b.featured, b.hidden],
  experience: [T('title', 'Role'), b.org, b.date, b.location, T('subtitle', 'Badge'), b.points, b.tags, b.links, b.featured, b.hidden],
  projects: [b.title, b.subtitle, b.category, b.description, b.points, b.tags, b.image, b.images, b.video, b.links, b.featured, b.hidden],
  skills: [T('title', 'Group name'), { key: 'tags', label: 'Skills', type: 'tags', help: 'Comma separated' }, b.hidden],
  education: [b.title, b.org, b.date, b.description, b.images, b.hidden],
  certifications: [b.title, b.category, b.date, b.description, T('image', 'Badge image (key or URL)'), b.tags, b.links, b.featured, b.hidden],
  talks: [b.title, b.org, b.date, b.location, b.description, b.points, b.images, b.video, b.links, b.hidden],
  events: [b.title, b.category, b.date, b.location, b.description, b.points, b.images, b.video, b.links, b.hidden],
  hackathons: [b.title, b.org, b.date, b.category, b.description, b.points, b.images, b.video, b.links, b.hidden],
  activities: [b.title, b.subtitle, b.category, b.date, b.description, b.images, b.video, b.links, b.hidden],
  awsjourney: [b.title, b.date, b.category, b.description, b.points, b.tags, b.images, b.links, b.hidden],
};
// certifications badge uses the image uploader too
itemFields.certifications![4] = { key: 'image', label: 'Badge / certificate image', type: 'image' };

export const profileFields: Field[] = [
  T('name', 'Name'), T('headline', 'Headline'), T('affiliation', 'Affiliation'), T('status', 'Status line'),
  { key: 'tagline', label: 'Tagline', type: 'textarea' }, { key: 'statement', label: 'Research statement', type: 'textarea' },
  { key: 'photo', label: 'Profile photo', type: 'image' },
  { key: 'heroImage', label: 'Hero background photo', type: 'image', help: 'Shown behind the top of the home page. Clear it to remove.' }, T('location', 'Location'), T('email', 'Email'), T('cvUrl', 'CV link'),
  { key: 'interests', label: 'Research interests', type: 'tags' },
  { key: 'stats', label: 'Headline numbers', type: 'pairs', pair: ['value', 'label'] },
  { key: 'socials', label: 'Social links', type: 'links' },
];

export const sectionLabels: Record<SectionKey, string> = {
  profile: 'Profile & hero', research: 'Research', phd: 'PhD journey', publications: 'Publications, conferences & trainings',
  experience: 'Experience', projects: 'Projects', skills: 'Skills', education: 'Education',
  certifications: 'Certifications', talks: 'Talks & sessions', events: 'Conferences & events',
  hackathons: 'Hackathons & awards', activities: 'Activities', awsjourney: 'AWS journey', contact: 'Contact',
};

/** Folder used in S3 for uploads from each section. */
export const uploadFolder = (s: SectionKey) => s;
