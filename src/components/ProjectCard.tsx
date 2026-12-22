import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const cover = project.images[0];
  const showPhoto = Boolean(cover) && !imageFailed;

  return (
    <motion.article
      className={`project-card ${featured ? "featured-card" : ""}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      {showPhoto ? (
        <div className="project-visual project-media">
          <img
            className="project-photo"
            src={cover}
            alt={`${project.title} preview`}
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            onError={() => setImageFailed(true)}
          />
          <span className="visual-caption">{project.category}</span>
        </div>
      ) : (
        <div className={`project-visual visual-${project.visual}`}>
          <div className="visual-window">
            <div className="window-bar">
              <i /><i /><i /><span>{project.visualLabel}</span>
            </div>
            <div className="visual-content">
              <div className="visual-symbol">{project.icon}</div>
              <div className="visual-lines"><i /><i /><i /></div>
              <div className="visual-pills"><i /><i /><i /></div>
            </div>
          </div>
          <span className="visual-caption">{project.category}</span>
        </div>
      )}
      <div className="project-info">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        <Link className="text-link" to={`/projects/${project.slug}`}>
          Explore project <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.article>
  );
}
