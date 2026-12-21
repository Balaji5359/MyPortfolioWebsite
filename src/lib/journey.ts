import type { Media, LinkItem } from '@/data/types';

/** Kinds of work a PhD student logs. */
export const ACTIVITY_KINDS = [
  'Coursework', 'Research', 'Publication', 'Conference', 'Training', 'Workshop',
  'Seminar / Talk', 'Teaching', 'Supervisor meeting', 'Project meeting', 'Data analysis', 'Development',
  'Documentation', 'Reading', 'Fieldwork', 'Milestone',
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

export interface JourneyMonth {
  id: string;          // "2027-01"
  period: string;      // "January 2027"
  title: string;
  summary: string;
  focus?: string[];
  blocks: Block[];
  updatedAt?: string;
}

/** @deprecated use JourneyMonth */
export type PhdMonth = JourneyMonth;

/** Year summary shown at the top of each year. */
export interface YearSummary { year: string; title?: string; summary?: string; highlights?: string[] }

export interface JourneyConfig {
  kind: 'jrf' | 'phd';
  prefix: string;            // content key prefix, e.g. "jrf-" → "jrf-2026-12"
  title: string;
  badge: string;
  intro: string;
  folder: string;            // S3 upload folder
  emptyText: string;
  /** First month of this journey; every month from here to today is shown automatically. */
  start: string;
}

export const JOURNEYS: Record<'jrf' | 'phd', JourneyConfig> = {
  jrf: {
    kind: 'jrf', prefix: 'jrf-', title: 'JRF Journey', badge: 'BREATHE · British Academy funded', folder: 'jrf-journey',
    intro: 'A month-by-month record of my work as a Junior Research Fellow on the BREATHE project at BITS Pilani, Hyderabad Campus: tasks, milestones, meetings, photos and documents.',
    emptyText: 'Monthly JRF updates will appear here.', start: '2026-09',
  },
  phd: {
    kind: 'phd', prefix: 'phd-', title: 'PhD Journey', badge: 'Computer Science & Information Systems', folder: 'phd-journey',
    intro: 'A month-by-month record of my PhD at BITS Pilani, Hyderabad Campus: coursework, research, papers, conferences, trainings, photos and documents.',
    emptyText: 'The first month will appear here in January 2027.', start: '2026-12',
  },
};

const clean = (id: string) => id.replace(/[^0-9a-z-]/gi, '').toLowerCase();
export const monthKey = (cfg: JourneyConfig, id: string) => cfg.prefix + clean(id);
export const yearKey = (cfg: JourneyConfig, year: string) => `${cfg.prefix}year-${year}`;
export const isMonthKey = (cfg: JourneyConfig, key: string) => new RegExp(`^${cfg.prefix}\\d{4}-\\d{2}`).test(key);
export const yearOf = (id: string) => (id.match(/^(\d{4})/)?.[1] ?? 'Other');

/** Normalise a month id: "2026-09", "202609", "202609-A" → "2026-09" / "2026-09-a". */
export const normaliseId = (id: string) => {
  const m = id.trim().match(/^(\d{4})-?(\d{2})(?:-?([a-z0-9]+))?$/i);
  return m ? `${m[1]}-${m[2]}${m[3] ? '-' + m[3].toLowerCase() : ''}` : clean(id);
};

/** Older JRF months were saved in the JRF_Experience table with fixed fields; show them as blocks. */
export interface LegacyCard {
  monthId: string; title: string; period: string; summary: string;
  tasks?: { task: string; subtasks: string[] }[]; highlights?: string[];
  resources?: { label: string; url: string; type?: string }[]; images?: { url: string; caption: string }[];
  updatedAt?: string;
}
const docKind: Record<string, string> = { doc: 'Doc', sheet: 'Sheet', github: 'Code', drive: 'Link', link: 'Link' };
export type LegacyMonth = JourneyMonth & { legacy: true; legacyId: string };
export const fromLegacy = (c: LegacyCard): LegacyMonth => {
  const blocks: Block[] = [];
  const tasks = (c.tasks || []).filter(t => t.task);
  if (tasks.length) blocks.push({ id: newBlockId(), type: 'tasks', title: 'Tasks', items: tasks.map(t => ({ text: t.task, sub: t.subtasks || [] })) });
  const hl = (c.highlights || []).filter(Boolean);
  if (hl.length) blocks.push({ id: newBlockId(), type: 'highlights', items: hl });
  const imgs = (c.images || []).filter(i => i.url);
  if (imgs.length) blocks.push({ id: newBlockId(), type: 'gallery', title: 'Photos', layout: 'mosaic', images: imgs.map(i => ({ src: i.url, caption: i.caption })) });
  const res = (c.resources || []).filter(r => r.url);
  if (res.length) blocks.push({ id: newBlockId(), type: 'docs', title: 'Resources & links', items: res.map(r => ({ label: r.label, url: r.url, kind: docKind[r.type || 'link'] || 'Link' })) });
  const d = c.updatedAt?.match(/^(\d{2})-(\d{2})-(\d{4})/);
  const id = normaliseId(c.monthId);
  return {
    id, period: monthLabel(id), title: c.title, summary: c.summary || '', focus: [], blocks,
    updatedAt: d ? `${d[3]}-${d[2]}-${d[1]}` : undefined, legacy: true, legacyId: c.monthId,
  };
};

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

export const currentMonthId = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

/** All month ids from `start` up to this month, newest first. */
export const monthsSince = (start: string, until = currentMonthId()) => {
  const out: string[] = [];
  let [y, m] = start.split('-').map(Number);
  const [ey, em] = until.split('-').map(Number);
  while (y < ey || (y === ey && m <= em)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m++; if (m > 12) { m = 1; y++; }
  }
  return out.reverse();
};
