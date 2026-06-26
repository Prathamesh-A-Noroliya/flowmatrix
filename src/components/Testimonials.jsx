import React from 'react';
import { testimonials } from '../data/testimonials';
import { SvgIcon } from '../utils/assetMap';

export default function Testimonials() {
  return (
    <section className="section-shell py-20">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold md:text-5xl">Operator <span className="text-gradient">feedback</span></h2>
        <p className="mx-auto mt-4 max-w-2xl text-[var(--panel-light)]">
          The copy stays grounded in product reality, with no fake enterprise brand claims.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((test) => (
          <article key={test.id} className="glass-panel rounded-[1.45rem] border-[rgba(217,232,226,0.1)] p-6 md:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(217,232,226,0.1)] bg-[rgba(241,246,244,0.05)] text-[var(--accent-primary)]">
                <SvgIcon name="cube16Solid" className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--panel-light)]">Verified operator note</div>
                <div className="mt-1 text-sm font-medium text-[var(--text-light)]">{test.role}</div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="text-[2.75rem] leading-none text-[var(--accent-primary)]/70">“</div>
              <p className="min-h-[7.5rem] text-lg leading-relaxed text-[var(--text-light)]">{test.quote}</p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((item) => (
                <span key={item} className="mini-dot h-2 w-2" />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}