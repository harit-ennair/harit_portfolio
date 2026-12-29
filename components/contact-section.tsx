import { ArrowUpRight, Download } from "lucide-react";
import { MoroccoClock } from "@/components/morocco-clock";
import { getContent } from "@/data/content";
import { getAssetPath } from "@/lib/assets";
import type { Locale } from "@/lib/i18n";

const handle = (url: string) => new URL(url).pathname.split("/").filter(Boolean).pop();

export function ContactSection({ locale }: { locale: Locale }) {
  const { ui: { contact }, profile } = getContent(locale);
  return (
    <section id="contact" className="closing">
      <div className="closing-wipe" aria-hidden="true" />
      <div className="wrap closing-grid">
        <div className="section-rail"><span>{contact.rail[0]}</span><span>{contact.rail[1]}</span></div>
        <h2>{contact.heading.map(line => <span className="type-mask" key={line}><span data-close-line>{line} </span></span>)}</h2>
        <div className="closing-bottom">
          <ul className="closing-list">
            <li><a className="closing-email" href={`mailto:${profile.email}`}><span>{contact.email}</span>{profile.email}<ArrowUpRight size={24} aria-hidden="true" /></a></li>
            {profile.cv && <li><a href={getAssetPath(profile.cv)} download><span>{contact.cv}</span>{contact.download}<Download size={22} aria-hidden="true" /></a></li>}
            <li><a href={profile.github}><span>GitHub</span>{handle(profile.github)}<ArrowUpRight size={24} aria-hidden="true" /></a></li>
            <li><a href={profile.linkedin}><span>LinkedIn</span>{handle(profile.linkedin)}<ArrowUpRight size={24} aria-hidden="true" /></a></li>
          </ul>
          <MoroccoClock />
        </div>
      </div>
    </section>
  );
}
