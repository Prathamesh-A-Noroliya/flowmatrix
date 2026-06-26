import React, { useState, useRef, useEffect } from 'react';
import { pricingMatrix } from '../data/pricingMatrix';
import { SvgIcon } from '../utils/assetMap';

export default function PricingEngine() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [currency, setCurrency] = useState('usd');
  
  const starterPriceRef = useRef(null);
  const proPriceRef = useRef(null);
  const enterprisePriceRef = useRef(null);

  useEffect(() => {
    if (starterPriceRef.current) {
      starterPriceRef.current.textContent = pricingMatrix[billingCycle][currency].starter;
    }
    if (proPriceRef.current) {
      proPriceRef.current.textContent = pricingMatrix[billingCycle][currency].pro;
    }
    if (enterprisePriceRef.current) {
      enterprisePriceRef.current.textContent = pricingMatrix[billingCycle][currency].enterprise;
    }
  }, [billingCycle, currency]);

  const symbol = currency === 'usd' ? '$' : '€';

  return (
    <section id="pricing" className="py-24 relative bg-[rgba(17,76,90,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Transparent <span className="text-gradient">Pricing</span></h2>
          <p className="text-[var(--panel-light)] max-w-2xl mx-auto text-lg mb-8">
            Scale your operations predictably. No hidden fees, no complex usage math.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Billing Toggle */}
            <div className="glass-panel p-1 rounded-lg flex items-center" role="group" aria-label="Billing cycle selection">
              <button 
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${billingCycle === 'monthly' ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={billingCycle === 'monthly'}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${billingCycle === 'annual' ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={billingCycle === 'annual'}
              >
                Annual <span className={`text-[10px] px-1.5 py-0.5 rounded ${billingCycle === 'annual' ? 'bg-[var(--bg-dark)] text-[var(--text-light)]' : 'bg-[var(--accent-primary)] text-[var(--bg-dark)]'}`}>Save 20%</span>
              </button>
            </div>

            {/* Currency Toggle */}
            <div className="glass-panel p-1 rounded-lg flex items-center" role="group" aria-label="Currency selection">
              <button 
                onClick={() => setCurrency('usd')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${currency === 'usd' ? 'bg-[rgba(17,76,90,0.8)] text-[var(--text-light)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={currency === 'usd'}
              >
                USD ($)
              </button>
              <button 
                onClick={() => setCurrency('eur')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${currency === 'eur' ? 'bg-[rgba(17,76,90,0.8)] text-[var(--text-light)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={currency === 'eur'}
              >
                EUR (€)
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Starter */}
          <div className="glass-panel rounded-2xl p-8 flex flex-col border-t-4 border-t-transparent hover:border-t-[var(--accent-secondary)] transition-all">
            <h3 className="font-mono text-xl font-bold mb-2">Starter</h3>
            <p className="text-[var(--panel-light)] text-sm mb-6">For small data teams building their first pipelines.</p>
            <div className="mb-6 flex items-baseline">
              <span className="text-2xl font-bold" aria-hidden="true">{symbol}</span>
              <span className="text-5xl font-bold text-[var(--text-light)]" ref={starterPriceRef}>
                {pricingMatrix.monthly.usd.starter}
              </span>
              <span className="text-[var(--panel-light)] ml-2">/ mo</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1" aria-label="Starter features">
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-secondary)]" />
                Up to 5 data sources
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-secondary)]" />
                Daily health syncs
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-secondary)]" />
                Community support
              </li>
            </ul>
            <button className="btn-secondary w-full py-3 rounded-lg text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--panel-light)]">Get Started</button>
          </div>

          {/* Pro */}
          <div className="glass-panel rounded-2xl p-8 flex flex-col border border-[var(--accent-primary)] shadow-[0_0_30px_rgba(255,200,1,0.05)] relative transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--accent-primary)] text-[var(--bg-dark)] text-xs font-bold px-3 py-1 rounded-full">
              Most Popular
            </div>
            <h3 className="font-mono text-xl font-bold mb-2">Pro</h3>
            <p className="text-[var(--panel-light)] text-sm mb-6">For growing organizations with critical SLAs.</p>
            <div className="mb-6 flex items-baseline">
              <span className="text-2xl font-bold" aria-hidden="true">{symbol}</span>
              <span className="text-5xl font-bold text-[var(--text-light)]" ref={proPriceRef}>
                {pricingMatrix.monthly.usd.pro}
              </span>
              <span className="text-[var(--panel-light)] ml-2">/ mo</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1" aria-label="Pro features">
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-primary)]" />
                Unlimited data sources
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-primary)]" />
                Real-time bottleneck detection
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-primary)]" />
                Priority email support
              </li>
            </ul>
            <button className="btn-primary w-full py-3 rounded-lg text-sm font-medium shadow-[0_4px_14px_rgba(255,200,1,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-dark)]">Start Free Trial</button>
          </div>

          {/* Enterprise */}
          <div className="glass-panel rounded-2xl p-8 flex flex-col border-t-4 border-t-transparent hover:border-t-[var(--accent-secondary)] transition-all">
            <h3 className="font-mono text-xl font-bold mb-2">Enterprise</h3>
            <p className="text-[var(--panel-light)] text-sm mb-6">For large-scale, highly compliant operations.</p>
            <div className="mb-6 flex items-baseline">
              <span className="text-2xl font-bold" aria-hidden="true">{symbol}</span>
              <span className="text-5xl font-bold text-[var(--text-light)]" ref={enterprisePriceRef}>
                {pricingMatrix.monthly.usd.enterprise}
              </span>
              <span className="text-[var(--panel-light)] ml-2">/ mo</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1" aria-label="Enterprise features">
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-secondary)]" />
                Dedicated control plane
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-secondary)]" />
                Custom predictive models
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                <SvgIcon name="chevronRight" className="w-4 h-4 text-[var(--accent-secondary)]" />
                24/7 dedicated account manager
              </li>
            </ul>
            <button className="btn-secondary w-full py-3 rounded-lg text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--panel-light)]">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>
  );
}