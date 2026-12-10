import React from 'react';
import { MapPin } from 'lucide-react';
import { SERVICE_AREAS } from './Areas';
import './Areas.css';

export const Areas: React.FC = () => {
  return (
    <section id="areas" className="section-pad areas-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Areas We Serve</div>
          <h2 className="section-title">Building across Ramanathapuram district</h2>
          <p className="section-subtitle">
            We take on projects in and around these towns with dedicated local supervision.
          </p>
        </div>

        <div className="areas-grid">
          {SERVICE_AREAS.map((area, idx) => (
            <article
              key={area.id}
              className="area-card"
              data-animate="zoom-in"
              style={{ '--delay': `${idx * 85}ms` } as React.CSSProperties}
            >
              <div className="area-icon-wrap" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <span className="area-role">{area.role}</span>
              <h3 className="area-town">{area.town}</h3>
              <p className="area-note">{area.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
