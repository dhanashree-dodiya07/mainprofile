import { BookOpen, BrainCircuit, Database, GraduationCap, Languages, Layers, MonitorSmartphone } from 'lucide-react';
import { about, education, highlights, person, strengths } from '../data/content';
import Reveal from '../components/Reveal';
import Tilt from '../components/Tilt';
import SectionHeader from '../components/SectionHeader';

const ICONS = { fullstack: Layers, ai: BrainCircuit, backend: Database, responsive: MonitorSmartphone } as const;

export default function About() {
  const current = education.find((e) => e.current);

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-title"
          eyebrow="Get to know me"
          title={
            <>
              Passionate about building <span className="text-gradient">clean &amp; user-friendly</span> web applications
            </>
          }
          intro="Turning ideas into data-driven AI/ML solutions and responsive, efficient web applications — from the model to the database to the interface."
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <Reveal>
              <div className="glass-card static-card rounded-3xl p-6 sm:p-8">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-espresso">
                  <BookOpen size={20} className="text-rose-500" aria-hidden="true" />
                  My Journey
                </h3>
                <div className="space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {about.paragraphs.map((p, i) => (
                    <p key={i}>{i === 0 ? p.replace("Hi, I'm Dhanashree — Motivated", "I'm a motivated") : p}</p>
                  ))}
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-blush-200/70 pt-6 text-sm sm:grid-cols-2">
                  {strengths.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-ink-soft">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => {
              const Icon = ICONS[h.key];
              return (
                <Reveal key={h.key} delay={i * 80}>
                  <Tilt className="glass-card group flex h-full flex-col rounded-3xl p-6">
                    <span className="glass-pill mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-rose-500 transition-transform group-hover:scale-110">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h4 className="mb-2 text-base font-bold text-espresso transition-colors group-hover:text-rose-600">{h.title}</h4>
                    <p className="text-sm leading-relaxed text-ink-muted">{h.text}</p>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>
            {current && (
              <Reveal delay={80}>
                <div className="glass-card flex items-center justify-between gap-4 rounded-3xl border-l-4 !border-l-rose-500 p-6">
                  <div>
                    <p className="mb-1 text-xs font-bold text-rose-600">Currently</p>
                    <h4 className="text-base font-bold text-espresso">Pursuing {current.title}</h4>
                    <p className="text-xs text-ink-muted sm:text-sm">
                      {current.org} · {current.period}
                    </p>
                  </div>
                  <span className="glass-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-rose-500">
                    <GraduationCap size={22} aria-hidden="true" />
                  </span>
                </div>
              </Reveal>
            )}
            <Reveal delay={120}>
              <div className="glass-card flex items-center justify-between gap-4 rounded-3xl p-6">
                <div>
                  <p className="mb-1 text-xs font-bold text-rose-600">Languages</p>
                  <h4 className="text-base font-bold text-espresso">{person.languages}</h4>
                </div>
                <span className="glass-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-rose-500">
                  <Languages size={22} aria-hidden="true" />
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
