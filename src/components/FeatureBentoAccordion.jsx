import React, { useEffect, useMemo, useRef, useState } from 'react';
import { features } from '../data/features';
import { SvgIcon } from '../utils/assetMap';

function FeatureMiniVisual({ visual }) {
  const shared = 'mini-visual-shell p-4';

  switch (visual) {
    case 'workflow':
      return (
        <div className={`${shared} h-[180px]`}>
          <div className="flex h-full flex-col justify-between">
            <div className="grid grid-cols-3 gap-3">
              {['Prompt', 'Rules', 'Run'].map((label, index) => (
                <div key={label} className="rounded-2xl border border-[rgba(217,232,226,0.12)] bg-[rgba(241,246,244,0.05)] p-3">
                  <div className="flex items-center justify-between">
                    <div className="mini-dot" />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[var(--panel-light)]">0{index + 1}</span>
                  </div>
                  <div className="mt-5 text-sm font-medium text-[var(--text-light)]">{label}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {['A', 'B', 'C', 'D'].map((item, index) => (
                <div key={item} className="flex items-center gap-2 rounded-xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-2 py-2">
                  <span className="mini-dot" />
                  <span className="text-[0.7rem] text-[var(--panel-light)]">{item}</span>
                  {index < 3 && <div className="mini-rail h-px flex-1 opacity-70" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 'sync':
      return (
        <div className={`${shared} h-[180px]`}>
          <div className="space-y-3">
            {[
              ['CRM', 'synced'],
              ['SQL', 'queued'],
              ['Sheets', 'live'],
              ['API', 'live'],
            ].map(([label, status], index) => (
              <div key={label} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-3 py-3">
                <span className={`mini-dot ${index === 1 ? 'bg-[var(--accent-secondary)]' : ''}`} />
                <div>
                  <div className="text-sm font-medium text-[var(--text-light)]">{label}</div>
                  <div className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[var(--panel-light)]">{status}</div>
                </div>
                <div className="h-2 w-16 overflow-hidden rounded-full bg-[rgba(241,246,244,0.08)]">
                  <div className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]" style={{ width: `${72 - index * 10}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'trend':
      return (
        <div className={`${shared} h-[180px]`}>
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[var(--panel-light)]">Forecast curve</div>
              <div className="chip-pill bg-[rgba(255,200,1,0.08)] text-[var(--accent-primary)]">94% confidence</div>
            </div>
            <div className="relative h-[92px]">
              <div className="absolute inset-x-0 bottom-0 top-0 rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)]" />
              <svg viewBox="0 0 300 100" className="absolute inset-0 h-full w-full">
                <path d="M12 72 C42 66, 60 78, 86 58 S130 30, 156 40 S200 18, 228 28 S264 16, 288 20" fill="none" stroke="rgba(255,200,1,0.92)" strokeWidth="3" strokeLinecap="round" />
                <path d="M12 72 C42 66, 60 78, 86 58 S130 30, 156 40 S200 18, 228 28 S264 16, 288 20 L288 92 L12 92 Z" fill="url(#trendFill)" opacity="0.18" />
                <defs>
                  <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255,200,1,0.8)" />
                    <stop offset="100%" stopColor="rgba(255,200,1,0)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute right-4 top-3 rounded-full border border-[rgba(255,200,1,0.24)] bg-[rgba(255,153,50,0.18)] px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-[var(--text-light)]">Alert</div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Delay', 'Anomaly', 'Forecast'].map((item) => (
                <div key={item} className="rounded-xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-2 py-2 text-center">
                  <div className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[var(--panel-light)]">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 'report':
      return (
        <div className={`${shared} h-[180px]`}>
          <div className="rounded-[1.1rem] border border-[rgba(217,232,226,0.1)] bg-[rgba(241,246,244,0.05)] p-3">
            <div className="flex items-center justify-between border-b border-[rgba(217,232,226,0.08)] pb-2">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[var(--panel-light)]">Ops report</div>
              <SvgIcon name="chartPie" className="h-4 w-4 text-[var(--accent-primary)]" />
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-5/6 rounded-full bg-[rgba(241,246,244,0.18)]" />
              <div className="h-2 w-3/4 rounded-full bg-[rgba(241,246,244,0.12)]" />
              <div className="h-2 w-4/6 rounded-full bg-[rgba(241,246,244,0.14)]" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[rgba(217,232,226,0.08)] bg-[rgba(17,76,90,0.45)] px-2 py-2">
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--panel-light)]">Summary</div>
                <div className="mt-1 text-sm text-[var(--text-light)]">Executive-ready</div>
              </div>
              <div className="rounded-xl border border-[rgba(217,232,226,0.08)] bg-[rgba(17,76,90,0.45)] px-2 py-2">
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--panel-light)]">Alerting</div>
                <div className="mt-1 text-sm text-[var(--text-light)]">Auto-sent</div>
              </div>
            </div>
          </div>
        </div>
      );
    case 'audit':
      return (
        <div className={`${shared} h-[180px]`}>
          <div className="space-y-3">
            {['Trigger logged', 'Change versioned', 'Decision stored', 'Export archived'].map((item, index) => (
              <div key={item} className="grid grid-cols-[auto_1fr] items-center gap-3 rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-3 py-3">
                <div className="relative flex h-8 w-8 items-center justify-center">
                  <span className="mini-dot" />
                  {index < 3 && <span className="absolute left-1/2 top-full h-5 w-px -translate-x-1/2 bg-[rgba(255,200,1,0.28)]" />}
                </div>
                <div>
                  <div className="text-sm font-medium text-[var(--text-light)]">{item}</div>
                  <div className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[var(--panel-light)]">Traceable event</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'routing':
      return (
        <div className={`${shared} h-[180px]`}>
          <div className="relative flex h-full items-center justify-center">
            <div className="absolute h-24 w-24 rounded-full border border-[rgba(255,200,1,0.25)] bg-[rgba(255,200,1,0.08)]" />
            <div className="absolute h-10 w-10 rounded-full bg-[var(--accent-primary)] shadow-[0_0_0_12px_rgba(255,200,1,0.08)]" />
            {[
              ['Teams', 'left-5 top-7'],
              ['Tools', 'right-6 top-6'],
              ['Alerts', 'bottom-5 left-10'],
              ['Dashboards', 'bottom-7 right-8'],
            ].map(([label, pos]) => (
              <div key={label} className={`absolute ${pos} rounded-full border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.06)] px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-[var(--panel-light)]`}>
                {label}
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default function FeatureBentoAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(media.matches);

    update();
    if (media.addEventListener) {
      media.addEventListener('change', update);
    } else {
      media.addListener(update);
    }

    return () => {
      if (media.removeEventListener) {
        media.removeEventListener('change', update);
      } else {
        media.removeListener(update);
      }
    };
  }, []);

  const handleCardInteraction = (index) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  const desktopCards = useMemo(() => features, []);

  return (
    <section id="features" className="section-shell relative py-24">
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-5xl">Complete Operational <span className="text-gradient">Clarity</span></h2>
        <p className="mx-auto max-w-2xl text-lg text-[var(--panel-light)]">
          Everything your data team needs to regain control over complex pipelines, packaged in a single cohesive environment.
        </p>
      </div>

      {isMobile ? (
        <div className="flex flex-col gap-4">
          {features.map((feature, index) => {
            const isActive = activeIndex === index;
            return (
              <article
                key={feature.id} 
                className={`glass-panel overflow-hidden rounded-[1.25rem] transition-all duration-300 ease-in-out ${isActive ? 'border-[var(--accent-primary)] shadow-[0_0_15px_rgba(255,200,1,0.1)]' : ''}`}
              >
                <button
                  className="flex w-full items-center justify-between p-5 text-left focus:outline-none focus-visible:bg-[rgba(17,76,90,0.5)]"
                  onClick={() => handleCardInteraction(isActive ? -1 : index)}
                  aria-expanded={isActive}
                  aria-controls={`feature-content-${feature.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`rounded-lg p-2 ${isActive ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'bg-[rgba(17,76,90,0.5)] text-[var(--panel-light)]'}`}>
                      <SvgIcon name={feature.icon} className="h-5 w-5" />
                    </div>
                    <span className="font-mono font-medium text-[var(--text-light)]">{feature.title}</span>
                  </div>
                  <div className={`transform transition-transform duration-300 ${isActive ? 'rotate-180 text-[var(--accent-primary)]' : 'text-[var(--panel-light)]'}`}>
                    <SvgIcon name="chevronDown" className="h-5 w-5" />
                  </div>
                </button>
                
                <div 
                  id={`feature-content-${feature.id}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isActive ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="border-t border-[rgba(217,232,226,0.05)] p-5 pt-4 text-sm text-[var(--panel-light)]">
                    <FeatureMiniVisual visual={feature.visual} />
                    <div className="mt-4 text-[var(--text-light)]">{feature.description}</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {feature.chips.map((chip) => (
                        <span key={chip} className="chip-pill bg-[rgba(241,246,244,0.04)] text-[var(--panel-light)]">
                          {chip}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-4 py-3">
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-[var(--panel-light)]">Metric</span>
                      <span className="font-mono text-sm text-[var(--accent-primary)]">{feature.metric}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 items-stretch">
          {desktopCards.map((feature, index) => (
            <article
              key={feature.id}
              className={`glass-panel group cursor-pointer rounded-[1.35rem] border border-[rgba(217,232,226,0.1)] p-5 transition-all duration-200 ease-out ${feature.span} ${activeIndex === index ? 'border-[var(--accent-primary)] bg-[rgba(17,76,90,0.62)] shadow-[0_0_20px_rgba(255,200,1,0.1)]' : ''}`}
              onMouseEnter={() => handleCardInteraction(index)}
              onFocus={() => handleCardInteraction(index)}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${feature.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardInteraction(index);
                }
              }}
            >
              <div className="flex h-full min-h-[260px] flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgba(217,232,226,0.1)] transition-colors duration-200 ${activeIndex === index ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'bg-[rgba(17,76,90,0.8)] text-[var(--panel-light)] group-hover:text-[var(--accent-primary)]'}`}>
                    <SvgIcon name={feature.icon} className="h-6 w-6" />
                  </div>
                  <div className="chip-pill bg-[rgba(255,200,1,0.08)] text-[var(--accent-primary)]">{feature.metric}</div>
                </div>

                <div className="mt-4">
                  <h3 className="font-mono text-xl font-bold text-[var(--text-light)]">{feature.title}</h3>
                  <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-[var(--panel-light)]">{feature.description}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {feature.chips.map((chip) => (
                    <span key={chip} className="chip-pill bg-[rgba(241,246,244,0.04)] text-[var(--panel-light)]">
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex-1">
                  <FeatureMiniVisual visual={feature.visual} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}