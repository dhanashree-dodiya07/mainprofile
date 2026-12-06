import { BrainCircuit, FolderGit2, GraduationCap, Wrench } from 'lucide-react';
import { projects, skills } from '../data/content';
import Reveal from '../components/Reveal';
import Tilt from '../components/Tilt';

const pad = (n: number) => String(n).padStart(2, '0');
const skillCount = new Set(skills.flatMap((s) => s.items)).size;

// Every number here is derived from the content or the résumé.
const STATS = [
  { value: pad(projects.filter((p) => p.type === 'AI / ML').length), label: 'AI / ML Projects', sub: 'CardioX & AI-Image Generator', Icon: BrainCircuit },
  { value: pad(projects.length), label: 'Projects Built', sub: 'AI/ML & full stack', Icon: FolderGit2 },
  { value: String(skillCount), label: 'Skills & Tools', sub: `Across ${skills.length} disciplines`, Icon: Wrench },
  { value: '8.62', label: 'Diploma CGPA', sub: 'Darshan University', Icon: GraduationCap },
];

export default function Stats() {
  return (
    <section aria-label="At a glance" className="relative z-10 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {STATS.map(({ value, label, sub, Icon }, i) => (
            <Reveal key={label} delay={i * 70}>
              <Tilt className="glass-card group flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-rose-500 shadow-sm transition-transform group-hover:scale-110">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold text-ink-faint">{pad(i + 1)}</span>
                </div>
                <div>
                  <p className="mb-1 text-3xl font-extrabold tracking-tight text-espresso transition-colors group-hover:text-rose-600 sm:text-4xl">{value}</p>
                  <p className="text-sm font-semibold text-ink-soft">{label}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{sub}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
