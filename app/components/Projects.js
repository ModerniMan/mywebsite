'use client';

import { useLang } from '@/lib/LangContext';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projectIcons = ['🛡️', '🤖', '📊', '📡', '🧠', '📄', '🚨'];
const projectColors = [
  '#6366f1',
  '#3b82f6',
  '#f59e0b',
  '#eab308',
  '#ef4444',
  '#06b6d4',
  '#22c55e',
];
const projectGradients = [
  'linear-gradient(135deg, #6366f1, #8b5cf6)',
  'linear-gradient(135deg, #3b82f6, #06b6d4)',
  'linear-gradient(135deg, #f59e0b, #ef4444)',
  'linear-gradient(135deg, #eab308, #f97316)',
  'linear-gradient(135deg, #ef4444, #dc2626)',
  'linear-gradient(135deg, #06b6d4, #0891b2)',
  'linear-gradient(135deg, #22c55e, #16a34a)',
];

export default function Projects({ githubProjects = [] }) {
  const { t } = useLang();

  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </motion.div>

        <div className="projects-grid">
          {t.projects.items.map((project, i) => {
            const accentColor = project.color || projectColors[i % projectColors.length];
            const accentGradient = project.color
              ? `linear-gradient(135deg, ${project.color}, color-mix(in oklab, ${project.color} 70%, #8b5cf6))`
              : projectGradients[i % projectGradients.length];
            const icon = project.icon || projectIcons[i % projectIcons.length];

            return (
              <motion.div
                key={i}
                className="project-card"
                style={{ '--card-accent': accentGradient, '--card-color': accentColor }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <div
                  className="project-icon"
                  style={{ background: `color-mix(in oklab, ${accentColor} 15%, transparent)`, color: accentColor }}
                  aria-hidden="true"
                >
                  {icon}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {(project.tags || []).map((tag, j) => (
                    <span key={j} className="project-tag">{tag}</span>
                  ))}
                </div>
                {project.link && (
                  <div className="project-links">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                      <FaExternalLinkAlt aria-hidden="true" /> {t.projects.viewLive}
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {githubProjects.length > 0 && (
          <div className="github-projects-block">
            <div className="github-projects-header">
              <h3 className="github-projects-title">
                <FaGithub aria-hidden="true" />
                {t.projects.githubTitle}
              </h3>
              <p className="github-projects-subtitle">{t.projects.githubSubtitle}</p>
            </div>

            <div className="github-projects-grid">
              {githubProjects.map((repo, i) => (
                <motion.article
                  key={repo.id ?? repo.name}
                  className="github-repo-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <div className="github-repo-top">
                    <h4 className="github-repo-name" dir="ltr">{repo.name}</h4>
                    {repo.stars > 0 && (
                      <span className="github-repo-stars" dir="ltr">★ {repo.stars}</span>
                    )}
                  </div>
                  <p className="github-repo-desc">
                    {repo.description || t.projects.noDescription}
                  </p>
                  {repo.tags && repo.tags.length > 0 && (
                    <div className="project-tags">
                      {repo.tags.map((tag, j) => (
                        <span key={j} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  )}
                  <div className="project-links">
                    <a href={repo.repoUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                      <FaGithub aria-hidden="true" /> {t.projects.viewCode}
                    </a>
                    {repo.link && (
                      <a href={repo.link} target="_blank" rel="noopener noreferrer" className="project-link">
                        <FaExternalLinkAlt aria-hidden="true" /> {t.projects.viewLive}
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
