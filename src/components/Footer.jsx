import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(217,232,226,0.1)] bg-[var(--bg-dark)] pt-14 pb-8">
      <div className="section-shell">
        <div className="grid gap-8 rounded-[1.5rem] border border-[rgba(217,232,226,0.08)] bg-[rgba(17,76,90,0.34)] p-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:p-8">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="text-[var(--accent-primary)]">
                <SvgIcon name="cube" className="h-6 w-6" />
              </div>
              <span className="font-mono text-lg font-bold tracking-tight text-[var(--text-light)]">
                FlowMatrix<span className="text-[var(--accent-primary)]">.ai</span>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--panel-light)]">
              The control tower for automated data teams. Connect, monitor, and scale without the chaos.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Local assets', 'Native motion', 'Semantic DOM'].map((item) => (
                <span key={item} className="chip-pill bg-[rgba(241,246,244,0.04)] text-[var(--panel-light)]">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-light)]">Platform</h3>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm text-[var(--panel-light)] transition-colors hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Platform</a></li>
              <li><a href="#workflow" className="text-sm text-[var(--panel-light)] transition-colors hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Workflow console</a></li>
              <li><a href="#pricing" className="text-sm text-[var(--panel-light)] transition-colors hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Pricing</a></li>
              <li><a href="#footer" className="text-sm text-[var(--panel-light)] transition-colors hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Security</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-light)]">Signals</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-[var(--panel-light)]"><SvgIcon name="arrowPath" className="h-4 w-4 text-[var(--accent-primary)]" />Native CSS motion</li>
              <li className="flex items-center gap-2 text-sm text-[var(--panel-light)]"><SvgIcon name="chartPie" className="h-4 w-4 text-[var(--accent-primary)]" />Pricing isolation</li>
              <li className="flex items-center gap-2 text-sm text-[var(--panel-light)]"><SvgIcon name="search" className="h-4 w-4 text-[var(--accent-primary)]" />Responsive context lock</li>
              <li className="flex items-center gap-2 text-sm text-[var(--panel-light)]"><SvgIcon name="linkSolid" className="h-4 w-4 text-[var(--accent-primary)]" />Local SVGs only</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[rgba(217,232,226,0.08)] pt-6 md:flex-row">
          <p className="text-xs font-mono text-[var(--panel-light)]">
            &copy; {new Date().getFullYear()} FlowMatrix AI. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#features" className="text-[var(--panel-light)] transition-colors hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]" aria-label="Platform section">
              <SvgIcon name="cube" className="h-5 w-5" />
            </a>
            <a href="#workflow" className="text-[var(--panel-light)] transition-colors hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]" aria-label="Workflow section">
              <SvgIcon name="arrowPath" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}