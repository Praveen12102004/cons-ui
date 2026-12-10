import React from 'react';
import { Check } from 'lucide-react';
import { PRICING_TIERS } from './Pricing';
import './Pricing.css';

interface PricingProps {
  selectedPlan: string;
  onSelectPlan: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ selectedPlan, onSelectPlan }) => {
  return (
    <section id="pricing" className="section-pad pricing-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Pricing</div>
          <h2 className="section-title">Straightforward, per-sq-ft pricing</h2>
          <p className="section-subtitle">
            No hidden line items. Final quotes depend on site survey and material grade.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier, idx) => {
            const isSelected = selectedPlan === tier.name;
            return (
              <article
                key={tier.id}
                className={`pricing-card ${tier.featured ? 'is-featured' : ''} ${
                  isSelected ? 'is-selected' : ''
                }`}
                data-animate="fade-up"
                style={{ '--delay': `${idx * 100}ms` } as React.CSSProperties}
              >
                {tier.badge && <span className="pricing-badge">{tier.badge}</span>}
                <p className="pricing-tagline">{tier.tagline}</p>
                <h3 className="pricing-name">{tier.name}</h3>

                <div className="pricing-price-row">
                  <span className="pricing-price">{tier.pricePerSqft}</span>
                  <span className="pricing-unit">/ sqft</span>
                </div>

                <ul className="pricing-features">
                  {tier.features.map((feat) => (
                    <li key={feat} className="pricing-feature-item">
                      <Check size={16} className="pricing-check" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`btn pricing-cta ${tier.featured ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => onSelectPlan(tier.name)}
                >
                  {isSelected ? 'Selected — Go to Form' : 'Get This Quote'}
                </a>
              </article>
            );
          })}
        </div>

        <p className="pricing-footnote" data-animate="fade-up">
          * Rates apply within Ramanathapuram district. Outstation projects quoted after site survey.
        </p>
      </div>
    </section>
  );
};
