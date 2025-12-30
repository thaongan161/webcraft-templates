import { templates } from "./templateData";
import TemplateCard from "./TemplateCard";

export default function TemplateGrid({ type }: { type: string }) {
  const filtered = templates.filter((t) => t.type === type);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((t) => (
        <TemplateCard
          key={t.id}
          title={t.title}
          image={t.image}
          demoUrl={t.demoUrl}
        />
      ))}
    </div>
  );
}
