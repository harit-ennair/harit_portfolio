import { ArrowUpRight, Download } from "lucide-react";
import { CasablancaClock } from "@/components/casablanca-clock";
import { profile } from "@/data/portfolio";
import { getAssetPath } from "@/lib/assets";

export function ContactSection() {
  return (
    <section id="contact" className="closing">
      <div className="closing-wipe" aria-hidden="true" />
      <div className="wrap closing-grid">
        <div><p className="folio-label">06 / Contact</p>
          <h2>{["LET’S BUILD", "SOMETHING TOGETHER."].map(line => <span className="type-mask" key={line}><span data-close-line>{line}</span></span>)}</h2>
          <div className="contact-actions">
            <a className="contact-cta" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={20} aria-hidden="true" /></a>
            {profile.cv && <a className="contact-cta contact-cta-quiet" href={getAssetPath(profile.cv)} download>Download CV (PDF)<Download size={18} aria-hidden="true" /></a>}
          </div>
          <div className="closing-links"><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a></div>
        </div>
        <CasablancaClock />
      </div>
    </section>
  );
}
