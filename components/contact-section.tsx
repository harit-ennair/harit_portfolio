import { ArrowUpRight, Download } from "lucide-react";
import { CasablancaClock } from "@/components/casablanca-clock";
import { profile } from "@/data/portfolio";
import { getAssetPath } from "@/lib/assets";

const handle = (url: string) => new URL(url).pathname.split("/").filter(Boolean).pop();

export function ContactSection() {
  return (
    <section id="contact" className="closing">
      <div className="closing-wipe" aria-hidden="true" />
      <div className="wrap closing-grid">
        <div className="section-rail"><span>Contact</span><span>06 / Contact</span></div>
        <h2>{["LET’S BUILD", "SOMETHING TOGETHER."].map(line => <span className="type-mask" key={line}><span data-close-line>{line} </span></span>)}</h2>
        <div className="closing-bottom">
          <ul className="closing-list">
            <li><a className="closing-email" href={`mailto:${profile.email}`}><span>Email</span>{profile.email}<ArrowUpRight size={24} aria-hidden="true" /></a></li>
            {profile.cv && <li><a href={getAssetPath(profile.cv)} download><span>CV</span>Download PDF<Download size={22} aria-hidden="true" /></a></li>}
            <li><a href={profile.github}><span>GitHub</span>{handle(profile.github)}<ArrowUpRight size={24} aria-hidden="true" /></a></li>
            <li><a href={profile.linkedin}><span>LinkedIn</span>{handle(profile.linkedin)}<ArrowUpRight size={24} aria-hidden="true" /></a></li>
          </ul>
          <CasablancaClock />
        </div>
      </div>
    </section>
  );
}
