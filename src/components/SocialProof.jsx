import React from 'react';

export default function SocialProof() {
  const metrics = [
    {
      value: '42%',
      title: 'Faster reporting cycles',
      description: 'Shorter handoff loops between data prep and decision-making.',
    },
    {
      value: '3.8x',
      title: 'Workflow throughput',
      description: 'More completed automations without adding manual review overhead.',
    },
    {
      value: '12K+',
      title: 'Automated tasks processed',
      description: 'A dense operations layer for recurring alerts, syncs, and summaries.',
    },
    {
      value: '99.9%',
      title: 'Workflow uptime',
      description: 'Resilient behavior for teams that need predictable execution.',
    },
  ];

  return (
    <section className="border-y border-[rgba(217,232,226,0.05)] bg-[rgba(17,76,90,0.08)] py-12">
      <div className="section-shell">
        <div className="text-center">
          <h2 className="mb-3 text-sm font-mono uppercase tracking-[0.36em] text-[var(--panel-light)]">
            Demo performance indicators
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--panel-light)]/90">
            Compact proof points that feel like a real product telemetry panel, not generic marketing filler.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <article key={metric.title} className="glass-panel rounded-[1.35rem] border-[rgba(217,232,226,0.1)] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-3xl font-bold text-[var(--text-light)]">{metric.value}</div>
                  <h3 className="mt-1 text-base font-semibold text-[var(--text-light)]">{metric.title}</h3>
                </div>
                <span className="mini-dot mt-1 shrink-0" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--panel-light)]">{metric.description}</p>

              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[rgba(241,246,244,0.08)]">
                <div className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)]" style={{ width: '72%' }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}