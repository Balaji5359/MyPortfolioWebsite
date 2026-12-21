import { useEffect, useRef, TextareaHTMLAttributes } from 'react';

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { minRows?: number };

/** Textarea that grows with its content, and can still be resized by dragging. */
const AutoTextarea = ({ minRows = 1, className = '', value, onChange, ...rest }: Props) => {
  const ref = useRef<HTMLTextAreaElement>(null);

  const fit = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  };

  useEffect(fit, [value]);

  return (
    <textarea
      ref={ref}
      rows={minRows}
      value={value}
      onChange={e => { onChange?.(e); fit(); }}
      className={`${className} resize-y overflow-hidden leading-relaxed`}
      {...rest}
    />
  );
};

export default AutoTextarea;
