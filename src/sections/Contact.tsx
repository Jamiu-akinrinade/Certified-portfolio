import { ArrowUpRight } from "lucide-react";
import SectionLabel from "../components/SectionLabel";
import SocialLinks from "../components/SocialLinks";
import { siteConfig } from "../data/siteConfig";

export default function Contact() {
  const hasContact = Boolean(
    siteConfig.whatsappUrl || siteConfig.githubUrl || siteConfig.linkedinUrl,
  );

  return (
    <section className="contact-section section container" id="contact">
      <SectionLabel>05 / CONTACT</SectionLabel>
      <div className="contact-panel">
        <div>
          <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
          <h2>Let's build something<br /><em>useful.</em></h2>
          <p className="contact-copy">Open to AI agent projects, freelance work and employment opportunities.</p>
        </div>
        <div className="contact-actions">
          {siteConfig.whatsappUrl ? (
            <a className="button button-primary" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
              Start a conversation <ArrowUpRight size={16} />
            </a>
          ) : (
            <p className="contact-pending">Public contact destination to be confirmed before launch.</p>
          )}
          {hasContact && <SocialLinks />}
        </div>
      </div>
    </section>
  );
}
