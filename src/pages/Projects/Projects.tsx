import React from 'react';
import { PROJECTS_LIST } from './Projects';
import './Projects.css';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="section-pad projects-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Projects</div>
          <h2 className="section-title">Currently on site</h2>
          <p className="section-subtitle">
            A look at what TamilaNex engineers are actively building right now.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS_LIST.map((project, idx) => (
            <article
              key={project.id}
              className="project-card"
              data-animate="clip-up"
              style={{ '--delay': `${idx * 110}ms` } as React.CSSProperties}
            >
              <div className="project-thumb">
                <img src={project.image} alt={project.alt} className="project-image" />
                <div className="project-badges">
                  <span className="project-badge">{project.category}</span>
                  <span className="project-badge stage">{project.stage}</span>
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-specs">{project.specs}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
