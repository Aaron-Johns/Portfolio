'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import type { LogEntry } from '@/lib/content';

/**
 * The career log: one vertical track that draws itself as you scroll, with a
 * waypoint per entry. Waypoints are numbered so the oldest is WP-01.
 */
export function FlightLog({ entries }: { entries: LogEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      {/* Track: dashed planned route, solid flown route on top */}
      <div aria-hidden className="absolute left-[7px] md:left-[151px] top-2 bottom-2 w-px border-l border-dashed border-rule" />
      <motion.div
        aria-hidden
        className="absolute left-[7px] md:left-[151px] top-2 bottom-2 w-px bg-signal origin-top print:hidden"
        style={{ scaleY: reduceMotion ? 1 : progress }}
      />

      {entries.map((entry, i) => {
        const wp = String(entries.length - i).padStart(2, '0');
        return (
          <li key={entry.title} className="relative grid md:grid-cols-[136px_1fr] gap-x-8 pl-8 md:pl-0 pb-14 last:pb-0">
            {/* Date column */}
            <div className="md:text-right pt-0.5 mb-2 md:mb-0 font-mono text-xs leading-5 text-muted">
              <div className="text-ink">{entry.date}</div>
              <div>WP-{wp}</div>
              <div className="uppercase tracking-wider text-[10px]">{entry.kind}</div>
            </div>

            {/* Waypoint marker */}
            <motion.span
              aria-hidden
              className="absolute left-0 md:left-[144px] top-1 h-[15px] w-[15px] border border-signal bg-paper"
              initial={reduceMotion ? false : { backgroundColor: 'var(--paper)' }}
              whileInView={{ backgroundColor: 'var(--signal)' }}
              viewport={{ once: true, margin: '0px 0px -40% 0px' }}
              transition={{ duration: 0.25 }}
            />

            {/* Entry */}
            <div className="md:pl-6 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-lg md:text-xl font-semibold tracking-tight">{entry.title}</h3>
                {entry.status && (
                  <span className="font-mono text-xs uppercase tracking-wider text-signal">{entry.status}</span>
                )}
              </div>
              <p className="text-sm text-muted mt-0.5">{entry.org}</p>

              <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed max-w-3xl">
                {entry.points.map((p) => (
                  <li key={p.text} className="text-ink/85">
                    {p.label && <span className="font-medium text-ink">{p.label}. </span>}
                    {p.text}
                  </li>
                ))}
              </ul>

              {(entry.stack || entry.certificate) && (
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
                  {entry.stack && (
                    <p>
                      <span className="text-ink/60">stack:</span> {entry.stack.join(' · ')}
                    </p>
                  )}
                  {entry.certificate && (
                    <a
                      href={entry.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink/70 underline decoration-rule underline-offset-4 hover:text-signal hover:decoration-signal transition-colors print:hidden"
                    >
                      View certificate ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
