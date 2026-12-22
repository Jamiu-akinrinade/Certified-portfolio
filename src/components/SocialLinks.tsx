import { Github, Linkedin, MessageCircle } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export default function SocialLinks() {
  return (
    <div className="social-links" aria-label="Social profiles">
      {siteConfig.githubUrl && (
        <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={17} />
        </a>
      )}
      {siteConfig.linkedinUrl && (
        <a href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={17} />
        </a>
      )}
      {siteConfig.whatsappUrl && (
        <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp">
          <MessageCircle size={17} />
        </a>
      )}
    </div>
  );
}
