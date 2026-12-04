import { FileText } from "lucide-react";

type EmptyTemplatesProps = {
  onReset: () => void;
};

export default function EmptyTemplates({ onReset }: EmptyTemplatesProps) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-lg border border-dashed border-[#D9DDE1] bg-white px-6 text-center">
      <FileText size={30} className="text-[#A0A6AF]" />

      <h2 className="mt-4 text-lg font-bold text-[#17243A]">
        No templates found
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[#737B85]">
        We couldn't find a template matching your search. Try another keyword or
        category.
      </p>

      <button
        onClick={onReset}
        className="mt-5 rounded-md bg-[#17243A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#263B55]" >
        View all templates
      </button>
    </div>
  );
}
