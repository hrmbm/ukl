import React, { useEffect, useRef } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (next: string) => void;
  ariaLabel: string;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  ariaLabel,
  multiline = false,
  className = '',
  placeholder = '',
}) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!multiline || !textareaRef.current) return;
    const el = textareaRef.current;
    const syncHeight = () => {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight + 2}px`;
    };
    syncHeight();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(syncHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, multiline]);

  if (!multiline) {
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
        placeholder={placeholder}
        className={`w-full bg-transparent px-1 py-0.5 rounded-sm transition-colors hover:bg-slate-100/70 focus:bg-sky-50/80 focus:outline-none focus:ring-1 focus:ring-blue-800/40 ${className}`}
      />
    );
  }

  return (
    <textarea
      ref={textareaRef}
      rows={1}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel}
      placeholder={placeholder}
      className={`w-full resize-none overflow-hidden bg-transparent px-1 py-0.5 rounded-sm transition-colors hover:bg-slate-100/70 focus:bg-sky-50/80 focus:outline-none focus:ring-1 focus:ring-blue-800/40 ${className}`}
    />
  );
};
