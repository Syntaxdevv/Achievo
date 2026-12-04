import TemplateCard, { type Template } from "./TemplateCard";

type TemplateGridProps = {
  templates: Template[];
  onPreview: (template: Template) => void;
  onUse: (id: number) => void;
};

export default function TemplateGrid({
  templates,
  onPreview,
  onUse,
}: TemplateGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onPreview={onPreview}
          onUse={onUse}
        />
      ))}
    </div>
  );
}
