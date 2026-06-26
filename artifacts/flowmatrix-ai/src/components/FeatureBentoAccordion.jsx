import React, { useState, useEffect } from 'react';
import { features } from '../data/features';
import { SvgIcon } from '../utils/assetMap';

export default function FeatureBentoAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleCardInteraction = (index) => {
    setActiveIndex(index);
  };

  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Complete Operational <span className="text-gradient">Clarity</span></h2>
        <p className="text-[var(--panel-light)] max-w-2xl mx-auto text-lg">
          Everything your data team needs to regain control over complex pipelines, packaged in a single cohesive environment.
        </p>
      </div>

      {isMobile ? (
        <div className="flex flex-col gap-4">
          {features.map((feature, index) => {
            const isActive = activeIndex === index;
            return (
              <div 
                key={feature.id} 
                className={`glass-panel rounded-xl overflow-hidden transition-all duration-300 ${isActive ? 'border-[var(--accent-primary)] shadow-[0_0_15px_rgba(255,200,1,0.1)]' : ''}`}
              >
                <button
                  className="w-full text-left p-5 flex items-center justify-between focus:outline-none focus-visible:bg-[rgba(17,76,90,0.5)]"
                  onClick={() => handleCardInteraction(isActive ? -1 : index)}
                  aria-expanded={isActive}
                  aria-controls={`feature-content-${feature.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'bg-[rgba(17,76,90,0.5)] text-[var(--panel-light)]'}`}>
                      <SvgIcon name={feature.icon} className="w-5 h-5" />
                    </div>
                    <span className="font-mono font-medium text-[var(--text-light)]">{feature.title}</span>
                  </div>
                  <div className={`transform transition-transform duration-300 ${isActive ? 'rotate-180 text-[var(--accent-primary)]' : 'text-[var(--panel-light)]'}`}>
                    <SvgIcon name="chevronDown" className="w-5 h-5" />
                  </div>
                </button>
                
                <div 
                  id={`feature-content-${feature.id}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isActive ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-5 pt-0 text-[var(--panel-light)] text-sm border-t border-[rgba(217,232,226,0.05)] mt-2">
                    {feature.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`glass-panel rounded-2xl p-8 flex flex-col justify-between group glass-panel-hover transition-all duration-300 cursor-pointer ${feature.span} ${activeIndex === index ? 'border-[var(--accent-primary)] shadow-[0_0_20px_rgba(255,200,1,0.1)] bg-[rgba(17,76,90,0.6)]' : ''}`}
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
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${activeIndex === index ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'bg-[rgba(17,76,90,0.8)] text-[var(--panel-light)] group-hover:text-[var(--accent-primary)]'}`}>
                  <SvgIcon name={feature.icon} className="w-6 h-6" />
                </div>
                <div className={`transform transition-transform duration-300 ${activeIndex === index ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'}`}>
                  <SvgIcon name="arrowTrendingUp" className="w-5 h-5 text-[var(--accent-primary)]" />
                </div>
              </div>
              <div>
                <h3 className="font-mono text-xl font-bold text-[var(--text-light)] mb-2">{feature.title}</h3>
                <p className="text-[var(--panel-light)] text-sm line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}