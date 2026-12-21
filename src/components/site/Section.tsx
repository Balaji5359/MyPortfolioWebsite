import { ReactNode } from 'react';
import { EditButton } from '@/components/admin/Admin';
import type { SectionKey } from '@/data/types';

interface Props {
  id: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  edit?: SectionKey;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}

const Section = ({ id, eyebrow, title, intro, edit, children, className = '', action }: Props) => (
  <section id={id} className={`py-14 sm:py-20 ${className}`}>
    <div className="container-page">
      {(title || eyebrow) && (
        <header className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
            {title && <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>}
            {intro && <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {action}
            {edit && <EditButton section={edit} />}
          </div>
        </header>
      )}
      {children}
    </div>
  </section>
);

export default Section;
