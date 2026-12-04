import {
  ArrowLeft,
  Download,
  Eye,
  FileText,
} from "lucide-react";

type EditorHeaderProps = {
  onBack: () => void;
  onTogglePreview: () => void;
  onExport: () => void;
  showPreview: boolean;
  isExporting: boolean;
};

export default function EditorHeader({
  onBack,
  onTogglePreview,
  onExport,
  showPreview,
  isExporting,
}: EditorHeaderProps) {
  return (
    <header className="border-b border-[#E9E4D9] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="text-[#737B85] transition hover:text-[#B42335]"
            aria-label="Back to templates">
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center gap-2">
            <FileText size={21} className="text-[#B42335]" />
            <span className="font-heading text-lg font-bold text-[#17243A]">
              achievo<span className="text-[#B42335]">.</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePreview}
            className="inline-flex items-center gap-2 border border-[#E9E4D9] px-3 py-2 text-xs font-semibold text-[#263B55] transition hover:border-[#B42335] hover:text-[#B42335] lg:hidden">
            <Eye size={15} />
            {showPreview ? "Hide Preview" : "Show Preview"}
          </button>

          <button
            type="button"
            onClick={onExport}
            disabled={isExporting}
            className="inline-flex items-center gap-2 bg-[#B42335] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#941C2C] disabled:opacity-60 sm:px-4">
            <Download size={15} />
            <span className="hidden sm:inline">
              {isExporting ? "Preparing..." : "Export PDF"}
            </span>
            <span className="sm:hidden">Export</span>
          </button>
        </div>
      </div>
    </header>
  );
}
