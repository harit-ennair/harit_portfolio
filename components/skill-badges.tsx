import { Braces, PanelsTopLeft, Database, Wrench, PencilRuler } from "lucide-react";

const icons = [Braces, PanelsTopLeft, Database, Wrench, PencilRuler];

export function SkillBadges({ groups, highlighted }: { groups: { title: string; items: string[] }[]; highlighted: string[] }) {
  return <>{groups.map((group, index) => {
    const Icon = icons[index] ?? Braces;
    return <div className="skill-row" key={group.title}>
      <h3><Icon size={18} aria-hidden="true" />{group.title}</h3>
      <div className="skill-badge-group">{group.items.map(item => <span className={highlighted.includes(item) ? "skill-badge skill-badge-main" : "skill-badge"} key={item}>{item}</span>)}</div>
    </div>;
  })}</>;
}
