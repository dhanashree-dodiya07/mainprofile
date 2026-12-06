import {
  BrainCircuit,
  Code,
  Database,
  MessagesSquare,
  Puzzle,
  RefreshCw,
  Terminal,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { skills } from '../data/content';
import { SKILL_LOGOS } from '../data/skillLogos';
import Reveal from '../components/Reveal';
import Tilt from '../components/Tilt';
import SectionHeader from '../components/SectionHeader';

const GROUP_ICONS: Record<string, LucideIcon> = {
  'Frontend Development': Code,
  'Backend & Database': Database,
  'Programming Languages': Terminal,
  'AI & Machine Learning': BrainCircuit,
  'Frameworks, Libraries & Tools': Wrench,
  'Soft Skills': Users,
};

const SHORT: Record<string, string> = {
  'Frontend Development': 'Frontend',
  'Backend & Database': 'Backend & DB',
  'Programming Languages': 'Language',
  'AI & Machine Learning': 'AI / ML',
  'Frameworks, Libraries & Tools': 'Library / Tool',
  'Soft Skills': 'Soft skill',
};

// Skills that have no brand logo get a fitting icon instead.
const FALLBACK_ICONS: Record<string, LucideIcon> = {
  'Machine Learning': BrainCircuit,
  'Problem Solving': Puzzle,
  'Communication Skills': MessagesSquare,
  Adaptability: RefreshCw,
  'Team Collaboration': Users,
};

const pad = (n: number) => String(n).padStart(2, '0');

/** The skill's official logo, or a rosé icon when it has none. */
function SkillIcon({ name, size }: { name: string; size: 'sm' | 'lg' }) {
  const logo = SKILL_LOGOS[name];
  const box = size === 'lg' ? 'h-10 w-10' : 'h-4 w-4';
  if (logo) {
    return <img src={logo} alt="" aria-hidden="true" loading="lazy" className={`${box} shrink-0 object-contain`} />;
  }
  const Icon = FALLBACK_ICONS[name] ?? Code;
  return size === 'lg' ? (
    <span className={`${box} flex shrink-0 items-center justify-center rounded-xl bg-blush-100 text-rose-500`}>
      <Icon size={20} aria-hidden="true" />
    </span>
  ) : (
    <Icon size={15} aria-hidden="true" className="shrink-0 text-rose-500" />
  );
}

// Technical skills only for the ticker; soft skills live in the cards below.
const ticker = skills
  .filter((g) => g.label !== 'Soft Skills')
  .flatMap((g) => g.items.map((item) => ({ item, group: g.label })));

function TickerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6" aria-hidden={hidden || undefined}>
      {ticker.map(({ item, group }) => (
        <div
          key={item}
          className="glass-card group flex shrink-0 items-center gap-3.5 rounded-2xl px-6 py-4 shadow-sm transition-all duration-300 hover:scale-105"
        >
          <span className="transition-transform duration-300 group-hover:scale-110">
            <SkillIcon name={item} size="lg" />
          </span>
          <span className="text-left">
            <span className="block text-sm font-bold text-ink-soft transition-colors group-hover:text-espresso">{item}</span>
            <span className="block text-[11px] font-medium text-ink-faint">{SHORT[group]}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[350px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-title"
          eyebrow="Tech stack & skills"
          title={
            <>
              Skills &amp; <span className="text-gradient">Technologies</span>
            </>
          }
          intro="Languages, frameworks and libraries across AI / ML and full stack — from machine learning models to APIs, databases and interfaces."
        />
      </div>

      {/* Infinite logo ticker */}
      <Reveal className="fade-x relative mb-14 w-full overflow-hidden py-3">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <TickerRow />
          <TickerRow hidden />
        </div>
      </Reveal>

      {/* Grouped cards */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = GROUP_ICONS[group.label] ?? Code;
            return (
              <Reveal as="li" key={group.label} delay={(i % 3) * 80}>
                <Tilt className="glass-card group flex h-full flex-col gap-5 rounded-3xl p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="glass-pill flex h-11 w-11 items-center justify-center rounded-2xl text-rose-500 transition-transform group-hover:scale-110">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-ink-faint">
                      {pad(i + 1)} · {group.items.length} skills
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-espresso transition-colors group-hover:text-rose-600 sm:text-xl">{group.label}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="tag inline-flex items-center gap-1.5 !py-1.5 !text-xs">
                        <SkillIcon name={item} size="sm" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Tilt>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
