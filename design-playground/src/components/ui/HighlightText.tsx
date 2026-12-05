import type { ReactNode } from 'react';

export type HighlightVariant = 'soft' | 'tint' | 'mint' | 'dark';

interface HighlightTextProps {
  text: string;
  variant?: HighlightVariant;
  className?: string;
}

const TOKEN_SPLIT_RE = /(\*\*[^*\n]+\*\*|`[^`\n]+`|\*[^*\n]+\*)/g;

const MARK_VARIANT_CLASSES: Record<HighlightVariant, string> = {
  soft: 'font-semibold text-ink',
  tint: 'font-semibold text-ink',
  mint: 'font-semibold text-ink',
  dark: 'font-semibold text-white',
};

const CODE_VARIANT_CLASSES: Record<HighlightVariant, string> = {
  soft: 'rounded-md border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-ink',
  tint: 'rounded-md border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-ink',
  mint: 'rounded-md border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-ink',
  dark: 'rounded-md border border-white/15 bg-white/12 px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-white',
};

export function stripHighlights(text: string): string {
  return text
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1');
}

export function renderHighlightedText(
  text: string,
  variant: HighlightVariant = 'soft'
): ReactNode[] {
  const parts = text.split(TOKEN_SPLIT_RE);
  const tokenClass = MARK_VARIANT_CLASSES[variant] || 'font-semibold text-ink';
  const codeClass = CODE_VARIANT_CLASSES[variant] || CODE_VARIANT_CLASSES.soft;

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const inner = part.slice(2, -2);
      if (!inner.trim()) return part;
      return (
        <strong key={index} className={tokenClass}>
          {renderHighlightedText(inner, variant)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      const inner = part.slice(1, -1);
      if (!inner.trim()) return part;
      return (
        <code key={index} className={codeClass}>
          {inner}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      const inner = part.slice(1, -1);
      if (!inner.trim()) return part;
      return (
        <em key={index} className="italic">
          {inner}
        </em>
      );
    }
    return part;
  });
}

export function HighlightText({
  text,
  variant = 'soft',
  className,
}: HighlightTextProps) {
  return <span className={className}>{renderHighlightedText(text, variant)}</span>;
}
