import { Award, CalendarDays, GraduationCap, School } from 'lucide-react';
import { education } from '../data/content';
import Reveal from '../components/Reveal';
import Tilt from '../components/Tilt';
import SectionHeader from '../components/SectionHeader';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/4 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-rose-400/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="education-title"
          eyebrow="Academic milestones"
          title={
            <>
              Education &amp; <span className="text-gradient">Learning Path</span>
            </>
          }
          intro="A foundation in computer engineering, now deepening into computer science — with projects alongside every step."
        />

        <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* connecting line */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-[2.15rem] hidden h-0.5 bg-gradient-to-r from-rose-400/30 via-rose-500/50 to-coffee-400/30 md:block" />
          {education.map((m, i) => (
            <Reveal as="li" key={m.title} delay={i * 100} className="relative">
              <div className="relative z-10 mb-5 flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm ${
                    m.current ? 'bg-gradient-to-tr from-rose-600 to-coffee-500 text-white' : 'glass-pill text-rose-500'
                  }`}
                >
                  {i === 2 ? <School size={20} aria-hidden="true" /> : <GraduationCap size={20} aria-hidden="true" />}
                </span>
                {m.current && <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-500/20">In progress</span>}
              </div>
              <Tilt className="glass-card group relative h-full overflow-hidden rounded-3xl p-6 sm:p-7">
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-2 select-none text-8xl font-black text-espresso/[0.04]">
                  {pad(i + 1)}
                </span>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="glass-pill inline-flex items-center gap-1.5 rounded-lg border-rose-500/20 px-2.5 py-0.5 text-xs font-bold text-rose-600">
                    <CalendarDays size={13} aria-hidden="true" />
                    {m.period}
                  </span>
                  {m.score && (
                    <span className="glass-pill inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-xs font-semibold text-ink-soft">
                      <Award size={13} aria-hidden="true" className="text-coffee-500" />
                      {m.score}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-espresso transition-colors group-hover:text-rose-600 sm:text-xl">{m.title}</h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">{m.org}</p>
              </Tilt>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
