import { forwardRef, useEffect, useRef, TextareaHTMLAttributes } from 'react';

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { minRows?: number };

/** Textarea that grows with its content, and can still be resized by dragging. */
const AutoTextarea = forwardRef<HTMLTextAreaElement, Props>(({ minRows = 1, className = '', value, onChange, ...rest }, outer) => {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  const fit = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  };

  useEffect(fit, [value]);

  return (
    <textarea
      ref={el => {
        ref.current = el;
        if (typeof outer === 'function') outer(el);
        else if (outer) outer.current = el;
      }}
      rows={minRows}
      value={value}
      onChange={e => { onChange?.(e); fit(); }}
      className={`${className} resize-y overflow-hidden leading-relaxed`}
      {...rest}
    />
  );
});
AutoTextarea.displayName = 'AutoTextarea';

export default AutoTextarea;
