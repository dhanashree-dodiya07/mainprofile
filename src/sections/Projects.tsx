import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { projects, type ProjectType } from '../data/content';
import Reveal from '../components/Reveal';
import Tilt from '../components/Tilt';
import SectionHeader from '../components/SectionHeader';

type Filter = 'All' | ProjectType;
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'All', label: 'All Projects' },
  { key: 'AI / ML', label: 'AI / ML' },
  { key: 'Full Stack', label: 'Full Stack' },
];

const pad = (n: number) => String(n).padStart(2, '0');

const BADGE: Record<ProjectType, string> = {
  'Full Stack': 'text-coffee-600 bg-coffee-400/10 border-coffee-400/30',
  'AI / ML': 'text-rose-600 bg-rose-500/10 border-rose-500/25',
};

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? projects : projects.filter((p) => p.type === filter);
  const count = (f: Filter) => (f === 'All' ? projects.length : projects.filter((p) => p.type === f).length);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/4 top-1/3 -z-10 h-[450px] w-[450px] rounded-full bg-rose-400/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-coffee-300/15 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="projects-title"
          eyebrow="Project showcase"
          title={
            <>
              Featured <span className="text-gradient">Projects &amp; Builds</span>
            </>
          }
          intro="AI / ML builds and full stack web applications — each with its stack and source."
        >
          <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map(({ key, label }) => {
              const on = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                    on
                      ? 'scale-105 bg-gradient-to-r from-rose-600 to-coffee-500 text-white shadow-md shadow-rose-500/20'
                      : 'glass-pill text-ink-muted hover:border-rose-500/30 hover:text-espresso'
                  }`}
                >
                  {label}
                  <span className={`text-[10px] ${on ? 'text-white/80' : 'text-ink-faint'}`}>{pad(count(key))}</span>
                </button>
              );
            })}
          </div>
        </SectionHeader>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 sm:gap-7">
          {visible.map((p, i) => (
            <Reveal as="li" key={`${filter}-${p.slug}`} delay={(i % 3) * 80}>
              <Tilt className="glass-card group flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7">
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-4 -right-2 select-none text-8xl font-black text-espresso/[0.04]">
                  {pad(projects.indexOf(p) + 1)}
                </span>
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className={`rounded-xl border px-3 py-1 text-xs font-bold ${BADGE[p.type]}`}>{p.type === 'AI / ML' ? 'AI / ML Project' : 'Full Stack Project'}</span>
                    <span className="text-[11px] font-semibold text-ink-muted">{p.year}</span>
                  </div>
                  <h3 className="mb-2.5 text-xl font-bold text-espresso transition-colors group-hover:text-rose-600 sm:text-2xl">{p.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-ink-muted">{p.description}</p>
                  <ul aria-label="Technologies" className="mb-6 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative z-10 flex items-center gap-2.5 border-t border-blush-200/70 pt-4">
                  <a
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-espresso transition-all hover:scale-105 hover:border-rose-500/50 active:scale-95"
                  >
                    <Github size={14} aria-hidden="true" /> Repository
                    <span className="sr-only">for {p.title}</span>
                  </a>
                  {p.liveDemo && (
                    <a
                      href={p.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-coffee-500 px-3.5 py-2.5 text-xs font-semibold text-white transition-all hover:scale-105 hover:from-rose-500 hover:to-coffee-400 active:scale-95"
                    >
                      <ExternalLink size={14} aria-hidden="true" /> Live Demo
                      <span className="sr-only">of {p.title}</span>
                    </a>
                  )}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
