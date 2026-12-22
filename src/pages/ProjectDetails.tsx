import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ProjectCarousel from "../components/ProjectCarousel";
import SectionLabel from "../components/SectionLabel";
import StatusLabel from "../components/StatusLabel";
import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="container not-found">
        <h1>Project not found.</h1>
        <Link className="text-link" to="/">Return home <ArrowRight size={15} /></Link>
      </main>
    );
  }

  return (
    <main className="container detail-page">
      <Link className="back-link" to="/">← Back to portfolio</Link>
      <SectionLabel>{project.category} / PROJECT OVERVIEW</SectionLabel>
      <div className="detail-status"><StatusLabel>{project.status}</StatusLabel></div>
      <h1>{project.title}</h1>
      <p className="detail-lead">{project.description}</p>

      {project.images.length > 0 ? (
        <ProjectCarousel images={project.images} title={project.title} />
      ) : (
        <div className={`project-visual detail-visual visual-${project.visual}`}>
          <div className="visual-window">
            <div className="window-bar"><i /><i /><i /><span>{project.visualLabel}</span></div>
            <div className="visual-content">
              <div className="visual-symbol">{project.icon}</div>
              <div className="visual-lines"><i /><i /><i /></div>
              <div className="visual-pills"><i /><i /><i /></div>
            </div>
          </div>
          <span className="visual-caption">ILLUSTRATIVE PROJECT VISUAL</span>
        </div>
      )}

      <div className="detail-columns">
        <div>
          <h2>Project overview</h2>
          <p>{project.overview}</p>
          <h2>Engineering focus</h2>
          <p>{project.engineering}</p>
        </div>
        <aside>
          <h3>Technology</h3>
          <div className="tag-list">
            {project.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          <h3>Project status</h3>
          <p>{project.status}</p>

        </aside>
      </div>
      <Link className="button button-secondary" to="/">
        Back to all projects <ArrowRight size={15} />
      </Link>
    </main>
  );
}
