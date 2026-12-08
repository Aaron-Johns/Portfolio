import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';

import { ThemeToggle } from '@/components/theme-toggle';
import { FlightLog } from '@/components/flight-log';
import { CONTACT, FLIGHT_LOG, SPECS } from '@/lib/content';

const FIRST_PLACES = FLIGHT_LOG.filter((e) => e.status?.startsWith('1st')).length;

function SectionHeader({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-3 mb-10">
      <h2 className="font-condensed text-2xl md:text-3xl font-semibold uppercase tracking-tight">
        <span className="font-mono text-sm font-normal text-signal mr-3 align-middle">{index}</span>
        {title}
      </h2>
      {note && <p className="hidden sm:block font-mono text-xs text-muted">{note}</p>}
    </div>
  );
}

const TITLE_BLOCK = [
  { label: 'Discipline', value: 'B.Tech AI & Data Science, 2022–26' },
  { label: 'Focus', value: 'Autonomy · Vision · ML' },
  { label: 'Base', value: 'Kottayam, Kerala, IN' },
  { label: 'Status', value: 'Open to opportunities', signal: true },
];

export default function Portfolio() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur print:hidden">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 font-mono text-xs">
          <a href="#top" className="font-medium tracking-wide">
            AJ <span className="text-muted">/ flight log</span>
          </a>
          <nav className="flex items-center gap-5 md:gap-7">
            <a href="#log" className="hidden sm:inline text-muted hover:text-ink transition-colors">Log</a>
                        <a href="#specs" className="hidden sm:inline text-muted hover:text-ink transition-colors">Specs</a>
            <a href={CONTACT.resume} download="Aaron_Johns_Resume.pdf" className="text-signal hover:underline underline-offset-4">
              Resume ↓
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 pt-28 md:pt-36 pb-16 space-y-28 md:space-y-36">
        {/* Hero */}
        <section>
          <p className="font-mono text-xs text-muted">
            Flight log <span className="text-signal">·</span> rev. Dec 2026
          </p>
          <h1 className="mt-4 font-condensed text-[17vw] md:text-[9.5rem] font-bold uppercase leading-[0.85] tracking-[-0.02em]">
            Aaron<br />Johns
          </h1>
          <p className="mt-8 max-w-2xl text-xl md:text-2xl leading-snug text-ink/85">
            I build autonomy and vision software for drones that fly in national competitions, and ML automation tools for real teams.
          </p>

          {/* Title block */}
          <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 border-t border-l border-rule">
            {TITLE_BLOCK.map((cell) => (
              <div key={cell.label} className="border-b border-r border-rule px-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{cell.label}</dt>
                <dd className={`mt-1 text-sm md:text-[15px] ${cell.signal ? 'text-signal' : ''}`}>
                  {cell.signal && <span aria-hidden className="mr-2 inline-block h-2 w-2 bg-signal align-middle" />}
                  {cell.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Contact */}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
            <a href={`mailto:${CONTACT.email}`} className="hover:text-signal transition-colors">{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className="hover:text-signal transition-colors">{CONTACT.phone}</a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-signal transition-colors">
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-signal transition-colors">
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={CONTACT.resume} download="Aaron_Johns_Resume.pdf" className="inline-flex items-center gap-1 text-signal hover:underline underline-offset-4 print:hidden">
              Resume PDF <ArrowDownToLine className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Record summary */}
          <p className="mt-12 border-y border-rule py-3 font-mono text-xs md:text-sm text-muted">
            <span className="text-ink">Record</span>
            <span className="mx-3 text-rule">|</span>
            Best national rank <span className="text-signal">AIR 12</span> (NIDAR 2025)
            <span className="mx-3 text-rule">|</span>
            <span className="text-signal">{FIRST_PLACES}×</span> 1st place
            <span className="mx-3 text-rule">|</span>
            Latest: Automation Intern, Ajio
          </p>
        </section>

        {/* Flight log */}
        <section id="log">
          <SectionHeader index="01" title="Flight log" note={`${FLIGHT_LOG.length} entries · newest first`} />
          <FlightLog entries={FLIGHT_LOG} />
        </section>

        {/* Specs */}
        <section id="specs">
          <SectionHeader index="02" title="Specifications" />
          <dl className="border-b border-rule">
            {SPECS.map((s) => (
              <div key={s.label} className="grid md:grid-cols-[200px_1fr] gap-x-8 gap-y-1 border-t border-rule py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted pt-0.5">{s.label}</dt>
                <dd className="text-[15px] leading-relaxed">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="flex flex-col sm:flex-row justify-between gap-3 border-t border-ink pt-4 font-mono text-xs text-muted">
          <p>End of log. © {new Date().getFullYear()} Aaron Johns</p>
          <a href="#top" className="hover:text-ink transition-colors print:hidden">Back to top ↑</a>
        </footer>
      </main>
    </>
  );
}
