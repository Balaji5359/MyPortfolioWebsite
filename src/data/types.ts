export interface Media { src: string; caption?: string }
export interface LinkItem { label: string; url: string }

/** One entry in any list section (a project, an event, a talk, a timeline step...). */
export interface Item {
  id: string;
  title: string;
  subtitle?: string;
  org?: string;
  date?: string;
  location?: string;
  category?: string;
  status?: string;
  description?: string;
  points?: string[];
  tags?: string[];
  image?: string;
  images?: Media[];
  video?: string;
  links?: LinkItem[];
  featured?: boolean;
  hidden?: boolean;
  /** id of the parent item (e.g. a workstream inside a research project) */
  parent?: string;
}

export interface ListSection {
  title?: string;
  intro?: string;
  items: Item[];
}

export interface Profile {
  name: string;
  headline: string;
  affiliation: string;
  tagline: string;
  statement: string;
  photo: string;
  /** Optional wide photo shown behind the top of the home page. */
  heroImage?: string;
  location: string;
  email: string;
  cvUrl: string;
  status: string;
  interests: string[];
  stats: { value: string; label: string }[];
  socials: LinkItem[];
}

export type ListSectionKey =
  | 'research' | 'phd' | 'publications' | 'experience' | 'projects' | 'skills' | 'education'
  | 'certifications' | 'talks' | 'events' | 'hackathons' | 'activities' | 'awsjourney' | 'contact';

export type SiteContent = { profile: Profile } & { [K in ListSectionKey]: ListSection };
export type SectionKey = keyof SiteContent;
