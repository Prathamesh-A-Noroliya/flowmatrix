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

  const symbols = { usd: '$', inr: '₹', eur: '€' };
  const symbol = symbols[currency];

  return (
    <section id="pricing" className="relative bg-[rgba(17,76,90,0.05)] py-24">
      <div className="section-shell">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Transparent <span className="text-gradient">Pricing</span></h2>
          <p className="mx-auto max-w-2xl text-lg text-[var(--panel-light)]">
            Scale your operations predictably. No hidden fees, no complex usage math.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-4">
            <div className="chip-pill bg-[rgba(255,200,1,0.08)] text-[var(--accent-primary)]">
              base × billing × discount × FX × tariff
            </div>
            <p className="text-sm text-[var(--panel-light)]">
              Annual applies a 20% matrix discount.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <div className="glass-panel flex items-center rounded-lg p-1" role="group" aria-label="Billing cycle selection">
              <button 
                onClick={() => setBillingCycle('monthly')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${billingCycle === 'monthly' ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={billingCycle === 'monthly'}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBillingCycle('annual')}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${billingCycle === 'annual' ? 'bg-[var(--accent-primary)] text-[var(--bg-dark)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={billingCycle === 'annual'}
              >
                Annual <span className={`text-[10px] px-1.5 py-0.5 rounded ${billingCycle === 'annual' ? 'bg-[var(--bg-dark)] text-[var(--text-light)]' : 'bg-[var(--accent-primary)] text-[var(--bg-dark)]'}`}>Save 20%</span>
              </button>
            </div>

            <div className="glass-panel flex items-center rounded-lg p-1" role="group" aria-label="Currency selection">
              <button 
                onClick={() => setCurrency('usd')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${currency === 'usd' ? 'bg-[rgba(17,76,90,0.8)] text-[var(--text-light)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={currency === 'usd'}
              >
                USD ($)
              </button>
              <button 
                onClick={() => setCurrency('inr')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${currency === 'inr' ? 'bg-[rgba(17,76,90,0.8)] text-[var(--text-light)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={currency === 'inr'}
              >
                INR (₹)
              </button>
              <button 
                onClick={() => setCurrency('eur')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${currency === 'eur' ? 'bg-[rgba(17,76,90,0.8)] text-[var(--text-light)]' : 'text-[var(--panel-light)] hover:text-[var(--text-light)]'}`}
                aria-pressed={currency === 'eur'}
              >
                EUR (€)
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
          <article className="glass-panel flex flex-col rounded-[1.5rem] border-t-4 border-t-transparent p-8 transition-all duration-200 ease-out hover:border-t-[var(--accent-secondary)]">
            <h3 className="mb-2 font-mono text-xl font-bold">Starter</h3>
            <p className="mb-6 text-sm text-[var(--panel-light)]">For small data teams building their first pipelines.</p>
            <div className="mb-6 flex items-baseline">
              <span className="text-2xl font-bold" aria-hidden="true">{symbol}</span>
              <span className="text-5xl font-bold text-[var(--text-light)]" ref={starterPriceRef}>
                {pricingMatrix.monthly.usd.starter}
              </span>
              <span className="text-[var(--panel-light)] ml-2">/ mo</span>
            </div>
            <ul className="mb-8 flex-1 space-y-4" aria-label="Starter features">
              {['Up to 5 data sources', 'Daily health syncs', 'Community support'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                  <span className="mini-check" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-secondary w-full rounded-lg py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--panel-light)]">Get Started</button>
          </article>

          <article className="glass-panel relative flex flex-col rounded-[1.5rem] border border-[var(--accent-primary)] p-8 shadow-[0_0_30px_rgba(255,200,1,0.05)] md:-translate-y-4">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-primary)] px-3 py-1 text-xs font-bold text-[var(--bg-dark)]">
              Most Popular
            </div>
            <div className="chip-pill w-fit bg-[rgba(255,200,1,0.08)] text-[var(--accent-primary)]">Growth</div>
            <h3 className="mb-2 mt-4 font-mono text-xl font-bold">Growth</h3>
            <p className="mb-6 text-sm text-[var(--panel-light)]">For growing organizations with critical SLAs.</p>
            <div className="mb-6 flex items-baseline">
              <span className="text-2xl font-bold" aria-hidden="true">{symbol}</span>
              <span className="text-5xl font-bold text-[var(--text-light)]" ref={proPriceRef}>
                {pricingMatrix.monthly.usd.pro}
              </span>
              <span className="text-[var(--panel-light)] ml-2">/ mo</span>
            </div>
            <ul className="mb-8 flex-1 space-y-4" aria-label="Growth features">
              {['Unlimited data sources', 'Real-time bottleneck detection', 'Priority email support'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                  <span className="mini-check" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-primary w-full rounded-lg py-3 text-sm font-medium shadow-[0_4px_14px_rgba(255,200,1,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-dark)]">Start Free Trial</button>
          </article>

          <article className="glass-panel flex flex-col rounded-[1.5rem] border-t-4 border-t-transparent p-8 transition-all duration-200 ease-out hover:border-t-[var(--accent-secondary)]">
            <h3 className="mb-2 font-mono text-xl font-bold">Enterprise</h3>
            <p className="mb-6 text-sm text-[var(--panel-light)]">For large-scale, highly compliant operations.</p>
            <div className="mb-6 flex items-baseline">
              <span className="text-2xl font-bold" aria-hidden="true">{symbol}</span>
              <span className="text-5xl font-bold text-[var(--text-light)]" ref={enterprisePriceRef}>
                {pricingMatrix.monthly.usd.enterprise}
              </span>
              <span className="text-[var(--panel-light)] ml-2">/ mo</span>
            </div>
            <ul className="mb-8 flex-1 space-y-4" aria-label="Enterprise features">
              {['Dedicated control plane', 'Custom predictive models', '24/7 dedicated account manager'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[var(--text-light)]">
                  <span className="mini-check" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-secondary w-full rounded-lg py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--panel-light)]">Contact Sales</button>
          </article>
        </div>
      </div>
    </section>
  );
}