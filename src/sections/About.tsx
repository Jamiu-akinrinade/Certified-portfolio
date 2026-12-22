import SectionLabel from "../components/SectionLabel";

const technologies = [
  "Python", "Gemini", "JavaScript", "Node.js",
  "Express", "PostgreSQL", "REST APIs", "Git",
];

export default function About() {
  return (
    <section className="about-section section" id="about">
      <div className="container about-layout">
        <div>
          <SectionLabel>04 / ABOUT</SectionLabel>
          <h2>Practical engineering.<br /><span>Business-aware thinking.</span></h2>
        </div>
        <div className="about-copy">
          <p>I’m an independent developer focused on building AI-powered systems that address practical business needs. My work combines agent development with backend engineering, database integration and web application development.</p>
          <p>I care about what happens beyond a successful model response: whether the data is correct, whether an action is authorized, and whether the system behaves predictably when something fails.</p>
          <div className="about-stack">
            {technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
