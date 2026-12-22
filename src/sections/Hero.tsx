import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Button from "../components/Button";
import ArchitectureVisual from "../components/ArchitectureVisual";
import { siteConfig } from "../data/siteConfig";

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <div className="availability">
          <span className="availability-dot" />
          {siteConfig.availability}
        </div>
        <p className="eyebrow">{siteConfig.role} <span> / </span> INDEPENDENT BUILDER</p>
        <h1>Engineering intelligent systems for <em>real-world</em> problems.</h1>
        <p className="hero-description">{siteConfig.positioning}</p>
        <div className="hero-actions">
          <Button href="#work">Explore my work <ArrowUpRight size={16} /></Button>
          <Button href="#contact" variant="secondary">Get in touch <ArrowUpRight size={16} /></Button>
        </div>
        <div className="hero-stack">
          <span>FOCUS</span><b>Python</b><i /><b>AI agents</b><i /><b>Backend systems</b>
        </div>
      </motion.div>
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.12 }}
      >
        <ArchitectureVisual />
      </motion.div>
      <a className="scroll-cue" href="#work">
        <span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} />
      </a>
    </section>
  );
}
