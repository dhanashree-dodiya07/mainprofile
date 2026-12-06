import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  children?: ReactNode;
};

/** Centred section heading: small pill label, title and an optional intro line. */
export default function SectionHeader({ eyebrow, title, intro, id, children }: Props) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl lg:text-5xl lg:leading-[1.1]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{intro}</p>}
      {children}
    </Reveal>
  );
}
