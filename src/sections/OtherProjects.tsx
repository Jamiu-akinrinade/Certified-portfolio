import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";

export default function OtherProjects() {
  const webProjects = projects.filter((project) => project.group === "web");

  return (
    <section className="other-section section container">
      <SectionHeading
        index="03"
        label="OTHER DEVELOPMENT WORK"
        title="Beyond AI agents."
        description="Web applications that demonstrate my wider frontend and full-stack development experience."
      />
      <div className="project-grid web-grid">
        {webProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
