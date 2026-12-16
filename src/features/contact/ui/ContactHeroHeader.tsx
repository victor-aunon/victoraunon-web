import type { JSX } from 'react';

interface ContactHeroHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
}

export default function ContactHeroHeader({
  eyebrow,
  title,
  subtitle,
}: ContactHeroHeaderProps): JSX.Element {
  return (
    <header className="flex flex-col gap-5 pb-10 border-b border-outline-variant/40">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-on-surface leading-tight">
        {title}
      </h1>
      <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
        {subtitle}
      </p>
    </header>
  );
}
