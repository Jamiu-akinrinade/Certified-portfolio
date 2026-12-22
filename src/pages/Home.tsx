import Hero from "../sections/Hero";
import FeaturedProjects from "../sections/FeaturedProjects";
import Capabilities from "../sections/Capabilities";
import OtherProjects from "../sections/OtherProjects";
import About from "../sections/About";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProjects />
      <Capabilities />
      <OtherProjects />
      <About />
      <Contact />
    </main>
  );
}
