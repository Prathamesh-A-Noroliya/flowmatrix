import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function WorkflowPreview() {
  return (
    <section id="workflow" className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-2xl p-4 md:p-8 relative overflow-hidden border border-[rgba(217,232,226,0.1)] shadow-2xl">
        {/* Mockup Top Bar */}
        <div className="flex items-center justify-between border-b border-[rgba(217,232,226,0.1)] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <div className="w-3 h-3 rounded-full bg-[rgba(217,232,226,0.2)]"></div>
              <div className="w-3 h-3 rounded-full bg-[rgba(217,232,226,0.2)]"></div>
              <div className="w-3 h-3 rounded-full bg-[rgba(217,232,226,0.2)]"></div>
            </div>
            <div className="ml-4 font-mono text-xs text-[var(--panel-light)] px-3 py-1 bg-[rgba(17,76,90,0.5)] rounded">
              ~/flowmatrix/pipelines/etl-main
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
              Healthy
            </div>
          </div>
        </div>

        {/* Workflow Diagram Mock */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 py-10" aria-label="Workflow automation visualization">
          
          <div className="glass-panel p-6 rounded-xl flex flex-col items-center gap-3 w-48 relative group glass-panel-hover">
            <div className="w-12 h-12 rounded-lg bg-[rgba(17,76,90,0.8)] flex items-center justify-center border border-[rgba(217,232,226,0.1)] text-[var(--accent-primary)] group-hover:scale-110 transition-transform">
              <SvgIcon name="linkSolid" className="w-6 h-6" />
            </div>
            <span className="font-mono text-sm text-[var(--text-light)]">Data Sources</span>
            <span className="text-xs text-[var(--panel-light)] text-center">PostgreSQL, Snowflake</span>
          </div>

          <div className="hidden md:flex flex-col items-center text-[var(--panel-light)]" aria-hidden="true">
            <SvgIcon name="arrowPath" className="w-6 h-6 animate-spin-slow opacity-50" />
            <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-30 mt-2"></div>
          </div>

          <div className="md:hidden flex justify-center text-[var(--panel-light)] my-2" aria-hidden="true">
            <SvgIcon name="chevronDown" className="w-6 h-6 opacity-50" />
          </div>

          <div className="glass-panel p-6 rounded-xl flex flex-col items-center gap-3 w-48 relative border-[var(--accent-primary)] border-opacity-30 group shadow-[0_0_20px_rgba(255,200,1,0.1)]">
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-[var(--accent-secondary)] rounded-full animate-pulse"></div>
            <div className="w-12 h-12 rounded-lg bg-[var(--accent-primary)] bg-opacity-20 flex items-center justify-center border border-[var(--accent-primary)] text-[var(--accent-primary)]">
              <SvgIcon name="cog8Tooth" className="w-6 h-6 animate-spin-slow" />
            </div>
            <span className="font-mono text-sm text-[var(--text-light)]">Matrix Engine</span>
            <span className="text-xs text-[var(--panel-light)] text-center">Auto-transforming</span>
          </div>

          <div className="hidden md:flex flex-col items-center text-[var(--panel-light)]" aria-hidden="true">
            <SvgIcon name="arrowPath" className="w-6 h-6 animate-spin-slow opacity-50" />
            <div className="h-[2px] w-16 bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent opacity-30 mt-2"></div>
          </div>

          <div className="md:hidden flex justify-center text-[var(--panel-light)] my-2" aria-hidden="true">
            <SvgIcon name="chevronDown" className="w-6 h-6 opacity-50" />
          </div>

          <div className="glass-panel p-6 rounded-xl flex flex-col items-center gap-3 w-48 relative group glass-panel-hover">
            <div className="w-12 h-12 rounded-lg bg-[rgba(17,76,90,0.8)] flex items-center justify-center border border-[rgba(217,232,226,0.1)] text-[var(--accent-secondary)] group-hover:scale-110 transition-transform">
              <SvgIcon name="chartPie" className="w-6 h-6" />
            </div>
            <span className="font-mono text-sm text-[var(--text-light)]">Decision Layer</span>
            <span className="text-xs text-[var(--panel-light)] text-center">BI & Reports Sync</span>
          </div>

        </div>
      </div>
    </section>
  );
}