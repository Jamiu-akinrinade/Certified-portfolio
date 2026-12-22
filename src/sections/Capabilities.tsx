import { Bot, Database, ShieldCheck, Workflow } from "lucide-react";
import SectionLabel from "../components/SectionLabel";

const capabilities = [
  {
    number: "01",
    title: "AI agent systems",
    text: "Agent loops, tool calling, task orchestration and model integration.",
    icon: Bot,
  },
  {
    number: "02",
    title: "Data & memory",
    text: "Database-backed retrieval, conversation context and persistent state.",
    icon: Database,
  },
  {
    number: "03",
    title: "Backend controls",
    text: "Server-side validation, authorization, permissions and safe tool execution.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Business integrations",
    text: "APIs, messaging channels and automation around existing business processes.",
    icon: Workflow,
  },
];

export default function Capabilities() {
  return (
    <section className="capabilities-section section" id="capabilities">
      <div className="container">
        <SectionLabel>02 / ENGINEERING CAPABILITIES</SectionLabel>
        <div className="section-heading capability-heading">
          <h2>More than prompts.<br /><span>Systems thinking.</span></h2>
          <p>Reliable AI applications require more than a model call. I focus on the components that make an agent useful inside a real workflow.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ number, title, text, icon: Icon }) => (
            <div className="capability-card" key={number}>
              <div className="capability-top"><Icon /><span>{number}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
