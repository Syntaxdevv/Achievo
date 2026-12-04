import { ArrowRight, Eye } from "lucide-react";
import ResumeDesign from "../resume/ResumeDesign";
import type { ResumeData, ResumeStyle } from "../../types/resume";

export type Template = {
  id: number;
  name: string;
  category: string;
  description: string;
  style: ResumeStyle;
  sample: ResumeData;
};

type TemplateCardProps = {
  template: Template;
  onPreview: (template: Template) => void;
  onUse: (id: number) => void;
};

const PREVIEW_WIDTH = 595;
const PREVIEW_HEIGHT = 842;
const PREVIEW_SCALE = 0.487;

export default function TemplateCard({
  template,
  onPreview,
  onUse,
}: TemplateCardProps) {
  return (
    <article className="group min-w-0">
      <button
        type="button"
        onClick={() => onPreview(template)}
        className="relative block w-full overflow-hidden rounded-lg border border-[#E1E4E8] bg-[#ECEEF1] p-5 transition duration-200 hover:border-[#BFC5CD] hover:shadow-[0_8px_25px_rgba(23,36,58,0.08)] sm:p-7"
        aria-label={`Preview ${template.name}`}
      >
        <div className="relative mx-auto aspect-[595/842] w-full max-w-[290px] overflow-hidden bg-white shadow-[0_3px_14px_rgba(23,36,58,0.15)]">
          <div
            className="pointer-events-none absolute left-0 top-0 origin-top-left"
            style={{
              width: `${PREVIEW_WIDTH}px`,
              height: `${PREVIEW_HEIGHT}px`,
              transform: `scale(${PREVIEW_SCALE})`,
            }}
          >
            <ResumeDesign
              style={template.style}
              {...template.sample}
              paperWidth={PREVIEW_WIDTH}
              paperHeight={PREVIEW_HEIGHT}
              fontScale={1}
            />
          </div>
        </div>

        <span className="absolute right-7 top-7 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-2 text-[11px] font-semibold text-[#17243A] opacity-0 shadow-sm transition group-hover:opacity-100">
          <Eye size={14} />
          Preview
        </span>
      </button>

      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <h3 className="text-[15px] font-bold tracking-tight text-[#17243A]">
            {template.name}
          </h3>

          <p className="mt-1.5 text-xs leading-5 text-[#737B85]">
            {template.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onUse(template.id)}
          className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#B42335] px-3 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#941C2C]"
        >
          Use
          <ArrowRight size={13} />
        </button>
      </div>

      <div className="mt-4 border-b border-[#E6E8EB]" />
    </article>
  );
}
