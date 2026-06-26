import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function WorkflowPreview() {
  return (
    <section id="workflow" className="relative -mt-4 pb-16">
      <div className="section-shell">
        <div className="glass-panel overflow-hidden rounded-[1.75rem] border-[rgba(217,232,226,0.1)] shadow-[0_24px_90px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between border-b border-[rgba(217,232,226,0.08)] px-4 py-4 md:px-6">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <div className="h-3 w-3 rounded-full bg-[rgba(217,232,226,0.18)]" />
                <div className="h-3 w-3 rounded-full bg-[rgba(217,232,226,0.18)]" />
                <div className="h-3 w-3 rounded-full bg-[rgba(217,232,226,0.18)]" />
              </div>
              <div className="chip-pill bg-[rgba(17,76,90,0.5)] text-[var(--panel-light)]">~/flowmatrix/pipelines/etl-main</div>
            </div>

            <div className="chip-pill border-[rgba(16,185,129,0.35)] bg-[rgba(16,185,129,0.08)] text-[#64f0b3]">
              <span className="mini-dot !h-2 !w-2 bg-[#10b981]" />
              Healthy
            </div>
          </div>

          <div className="grid gap-6 px-4 py-5 md:px-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="chip-pill bg-[rgba(241,246,244,0.05)] text-[var(--panel-light)]">
                  <SvgIcon name="linkSolid" className="h-4 w-4" />
                  Active pipeline
                </div>
                <div className="chip-pill bg-[rgba(241,246,244,0.05)] text-[var(--panel-light)]">ETL / Main / Watcher</div>
                <div className="chip-pill bg-[rgba(255,200,1,0.08)] text-[var(--accent-primary)]">Live route</div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
                {[
                  ['Data Sources', 'PostgreSQL, Sheets, APIs', 'linkSolid'],
                  ['Matrix Engine', 'Normalize → transform → score', 'cog8Tooth'],
                  ['Decision Layer', 'Reports, alerts, dashboards', 'chartPie'],
                ].map(([title, subtitle, icon], index) => (
                  <React.Fragment key={title}>
                    <article className="glass-panel-hover relative rounded-[1.35rem] border border-[rgba(217,232,226,0.1)] bg-[rgba(17,76,90,0.4)] p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(255,200,1,0.26)]">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgba(217,232,226,0.12)] bg-[rgba(241,246,244,0.05)] text-[var(--accent-primary)]">
                          <SvgIcon name={icon} className="h-6 w-6" />
                        </div>
                        <div className="mini-dot" />
                      </div>
                      <div className="mt-4 font-mono text-lg font-bold text-[var(--text-light)]">{title}</div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--panel-light)]">{subtitle}</p>
                    </article>

                    {index < 2 && (
                      <div className="hidden items-center lg:flex" aria-hidden="true">
                        <div className="relative flex items-center">
                          <div className="mini-rail h-px w-14 opacity-60" />
                          <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-primary)] shadow-[0_0_0_8px_rgba(255,200,1,0.08)] animate-pulse" />
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ['Sync CRM records', '0:14', 'linkSolid'],
                  ['Normalize SQL table', '0:28', 'search'],
                  ['Route anomaly alert', '0:41', 'arrowPath'],
                  ['Generate report', '0:58', 'chartPie'],
                ].map(([label, time, icon]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(217,232,226,0.1)] bg-[rgba(17,76,90,0.45)] text-[var(--panel-light)]">
                      <SvgIcon name={icon} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--text-light)]">{label}</div>
                      <div className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-[var(--panel-light)]">{time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="grid gap-4">
              <div className="rounded-[1.35rem] border border-[rgba(217,232,226,0.1)] bg-[rgba(17,76,90,0.42)] p-5">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--panel-light)]">Activity feed</div>
                  <div className="chip-pill bg-[rgba(255,200,1,0.08)] text-[var(--accent-primary)]">Live</div>
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    ['Sync CRM records', '2m ago'],
                    ['Normalize SQL table', '3m ago'],
                    ['Route anomaly alert', '4m ago'],
                    ['Generate report', '6m ago'],
                  ].map(([label, ago], index) => (
                    <div key={label} className="flex items-center gap-3 rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-3 py-3">
                      <div className={`mini-dot ${index === 2 ? 'bg-[var(--accent-secondary)]' : ''}`} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm text-[var(--text-light)]">{label}</div>
                        <div className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[var(--panel-light)]">{ago}</div>
                      </div>
                      <SvgIcon name="chevronRight" className="h-4 w-4 text-[var(--panel-light)]" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  ['24ms', 'route'],
                  ['99.9%', 'uptime'],
                  ['8', 'connectors'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-[1.25rem] border border-[rgba(217,232,226,0.1)] bg-[rgba(241,246,244,0.04)] px-4 py-4 text-center">
                    <div className="font-mono text-xl font-bold text-[var(--text-light)]">{value}</div>
                    <div className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-[var(--panel-light)]">{label}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}