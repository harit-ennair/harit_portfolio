import { ArrowUpRight } from "lucide-react";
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
          <a className="contact-cta" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={20} /></a>
          <div className="closing-links"><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a>{profile.cv && <a href={getAssetPath(profile.cv)} download>Download CV</a>}</div>
        </div>
        <CasablancaClock />
      </div>
    </section>
  );
}
