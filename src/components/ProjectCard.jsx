import { Link } from 'react-router-dom';
import { linkAttrs } from '../lib/linkAttrs';
import { motion } from 'framer-motion';
import ProjectMockup from './ui/ProjectMockup';

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <a
        href={project.liveUrl}
        {...linkAttrs(project.liveUrl)}
        className="project-preview-wrap"
        title={`Abrir ${project.title}`}
      >
        <ProjectMockup slug={project.slug} />
        <span className="project-index-badge">0{index + 1}</span>
        <div className="project-preview-hover-tag">
          <span>Abrir projeto ↗</span>
        </div>
      </a>

      <p className="eyebrow">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      
      <div className="tags">
        {project.tech.map(t => (
          <span key={t}>{t}</span>
        ))}
      </div>

      <div className="project-card-footer-links">
        <a
          href={project.liveUrl}
          {...linkAttrs(project.liveUrl)}
          className="project-link-primary"
        >
          Ver projeto <span className="arrow">↗</span>
        </a>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link-subtle"
          >
            Código no GitHub ↗
          </a>
        )}

        <Link to={`/projects/${project.slug}`} className="project-link-subtle">
          Ver detalhes →
        </Link>
      </div>
    </motion.article>
  );
}
