import type { Media, LinkItem } from '@/data/types';

/** Kinds of work a PhD student logs. */
export const ACTIVITY_KINDS = [
  'Coursework', 'Research', 'Publication', 'Conference', 'Training', 'Workshop',
  'Seminar / Talk', 'Teaching', 'Supervisor meeting', 'Reading', 'Fieldwork', 'Milestone',
] as const;
export type ActivityKind = typeof ACTIVITY_KINDS[number];

export const DOC_KINDS = ['PDF', 'Slides', 'Doc', 'Sheet', 'Code', 'Data', 'Link'] as const;
export interface DocItem { label: string; url: string; kind?: string }
export interface TaskItem { text: string; sub?: string[]; done?: boolean }

export type Block =
  | { id: string; type: 'heading'; text: string }
  | { id: string; type: 'text'; text: string }
  | { id: string; type: 'note'; text: string }
  | { id: string; type: 'tasks'; title?: string; items: TaskItem[] }
  | { id: string; type: 'highlights'; items: string[] }
  | { id: string; type: 'activity'; kind: ActivityKind; title: string; date?: string; place?: string; description?: string; link?: string; images?: Media[] }
  | { id: string; type: 'gallery'; title?: string; layout?: 'mosaic' | 'grid' | 'masonry'; images: Media[] }
  | { id: string; type: 'imagelink'; src: string; caption?: string; url?: string }
  | { id: string; type: 'docs'; title?: string; items: DocItem[] }
  | { id: string; type: 'links'; title?: string; items: LinkItem[] };

export type BlockType = Block['type'];

export interface PhdMonth {
  id: string;          // "2027-01"
  period: string;      // "January 2027"
  title: string;
  summary: string;
  focus?: string[];
  blocks: Block[];
  updatedAt?: string;
}

export const PREFIX = 'phd-';
export const keyFor = (id: string) => PREFIX + id.replace(/[^0-9a-z-]/gi, '').toLowerCase();

export const newBlockId = () => Math.random().toString(36).slice(2, 9);

export const BLOCK_LABELS: Record<BlockType, { label: string; help: string }> = {
  heading: { label: 'Heading', help: 'A section title inside the month' },
  text: { label: 'Text', help: 'Paragraphs of writing' },
  note: { label: 'Note / reflection', help: 'A highlighted callout' },
  tasks: { label: 'Tasks', help: 'Checklist with optional subtasks' },
  highlights: { label: 'Highlights', help: 'Key achievements of the month' },
  activity: { label: 'Activity', help: 'Conference, training, publication, coursework…' },
  gallery: { label: 'Photo gallery', help: 'Several photos in a clean layout' },
  imagelink: { label: 'Image link', help: 'One image that opens a link' },
  docs: { label: 'Documents', help: 'PDFs, slides, sheets, code' },
  links: { label: 'Links', help: 'A list of web links' },
};

export const emptyBlock = (type: BlockType): Block => {
  const id = newBlockId();
  switch (type) {
    case 'heading': case 'text': case 'note': return { id, type, text: '' };
    case 'tasks': return { id, type, items: [{ text: '', sub: [] }] };
    case 'highlights': return { id, type, items: [''] };
    case 'activity': return { id, type, kind: 'Research', title: '' };
    case 'gallery': return { id, type, layout: 'mosaic', images: [] };
    case 'imagelink': return { id, type, src: '' };
    case 'docs': return { id, type, items: [] };
    case 'links': return { id, type, items: [] };
  }
};

export const monthLabel = (id: string) => {
  const m = id.match(/^(\d{4})-(\d{2})/);
  if (!m) return id;
  return new Date(Number(m[1]), Number(m[2]) - 1, 1).toLocaleString('en-GB', { month: 'long', year: 'numeric' });
};
