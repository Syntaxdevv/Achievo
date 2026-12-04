import { ArrowLeft, Download } from "lucide-react";

type EditorActionsProps = {
  onBack: () => void;
  onExport: () => void;
  isExporting: boolean;
};

export default function EditorActions({
  onBack,
  onExport,
  isExporting,
}: EditorActionsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center justify-center gap-2 border border-[#E9E4D9] px-4 py-2.5 text-sm font-semibold text-[#263B55] transition hover:border-[#B42335] hover:text-[#B42335]">
        <ArrowLeft size={16} />
        Back to Templates
      </button>

      <button
        type="button"
        onClick={onExport}
        disabled={isExporting}
        className="inline-flex items-center justify-center gap-2 bg-[#B42335] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#941C2C] disabled:cursor-not-allowed disabled:opacity-60">
        <Download size={16} />
        {isExporting ? "Preparing PDF..." : "Download Resume PDF"}
      </button>
    </div>
  );
}
