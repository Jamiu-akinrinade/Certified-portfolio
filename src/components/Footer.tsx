import SocialLinks from "./SocialLinks";
import { siteConfig } from "../data/siteConfig";

export default function Footer() {
  const brand = siteConfig.displayName.trim() || "C3RTIFY T3CH";

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {brand}. Built with intention.</span>
        <SocialLinks />
        <a href="#top" onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
