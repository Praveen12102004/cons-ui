import React from 'react';
import { Building2, Compass, Hammer, PaintBucket } from 'lucide-react';
import { SERVICES_LIST, ServiceIconKey } from './Services';
import './Services.css';

const renderServiceIcon = (icon: ServiceIconKey) => {
  switch (icon) {
    case 'architecture':
      return <Compass size={22} />;
    case 'civil':
      return <Building2 size={22} />;
    case 'interior':
      return <PaintBucket size={22} />;
    case 'renovation':
      return <Hammer size={22} />;
  }
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="section-pad services-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Services</div>
          <h2 className="section-title">What we build</h2>
          <p className="section-subtitle">
            From first drawing to final coat of paint — four disciplines, one accountable TamilaNex
            team.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_LIST.map((service, idx) => (
            <article
              key={service.id}
              className="service-card"
              data-animate="fade-up"
              style={{ '--delay': `${idx * 95}ms` } as React.CSSProperties}
            >
              <div className="service-icon-box" aria-hidden="true">
                {renderServiceIcon(service.icon)}
              </div>
              <span className="service-tag">{service.tag}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
