import { ArrowRight, X } from "lucide-react";
import ResumeDesign from "../resume/ResumeDesign";
import type { Template } from "./TemplateCard";

type TemplatePreviewModalProps = {
  template: Template | null;
  onClose: () => void;
  onUse: (id: number) => void;
};

export default function TemplatePreviewModal({
  template,
  onClose,
  onUse,
}: TemplatePreviewModalProps) {
  if (!template) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#111827]/55 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}>
      <div
        className="my-auto flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/30 bg-white shadow-[0_25px_90px_rgba(0,0,0,0.3)]"
        onClick={(event) => event.stopPropagation()}>
        <div className="flex shrink-0 items-center justify-between border-b border-[#E8EAED] px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#B42335]">
              Resume preview
            </p>

            <h2 className="mt-1 text-lg font-bold text-[#17243A] sm:text-xl">
              {template.name}
            </h2>

            <p className="mt-1 text-xs text-[#737B85]">
              {template.description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] text-[#737B85] transition hover:border-[#B42335] hover:bg-[#B42335] hover:text-white" >
            <X size={17} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-[#E9EBEF] p-4 sm:p-8">
          <div className="mx-auto w-full max-w-[595px]">
            <div className="relative w-full overflow-hidden bg-white shadow-[0_5px_30px_rgba(23,36,58,0.18)]">
              <ResumeDesign
                style={template.style}
                {...template.sample}
                paperWidth={595}
                paperHeight={842}
                fontScale={1}
              />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[#E8EAED] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-4 py-2.5 text-sm font-semibold text-[#737B85] transition hover:bg-[#F3F4F5] hover:text-[#17243A]">
            Close preview
          </button>

          <button
            type="button"
            onClick={() => onUse(template.id)}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#B42335] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#941C2C]">
            Use this template
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
