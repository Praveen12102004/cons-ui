import React from 'react';
import { Home as HomeIcon } from 'lucide-react';
import { BRAND_NAME } from '../Header/Header';
import { FOOTER_COLUMNS, FOOTER_SERVICE_TOWNS } from './Footer';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a href="#home" className="footer-brand">
              <span className="footer-brand-badge" aria-hidden="true">
                <HomeIcon size={17} strokeWidth={2.4} />
              </span>
              <span>{BRAND_NAME}</span>
            </a>
            <p className="footer-summary">
              Engineer-led residential, commercial, and renovation specialists building honest,
              durable spaces across Ramanathapuram district.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="footer-col">
              <h3 className="footer-heading">{col.heading}</h3>
              <ul className="footer-list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <p>{FOOTER_SERVICE_TOWNS}</p>
        </div>
      </div>
    </footer>
  );
};
