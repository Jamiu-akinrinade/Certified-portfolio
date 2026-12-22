import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";

export default function FeaturedProjects() {
  const aiProjects = projects.filter((project) => project.group === "ai");

  return (
    <section className="work-section section container" id="work">
      <SectionHeading
        index="01"
        label="SELECTED WORK"
        title={<>Built to do<br /><span>more than chat.</span></>}
        description="A selection of AI agent systems focused on practical business workflows, useful integrations and controlled actions."
      />
      <div className="project-grid ai-grid">
        {aiProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} featured={index === 0} />
        ))}
      </div>
    </section>
  );
}
