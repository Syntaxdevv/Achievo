import { useState } from "react";
import { Check, ChevronDown, FileText } from "lucide-react";
import { paperSizes } from "../../data/paperSizes";

type PaperSizeSelectorProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function PaperSizeSelector({
  value,
  onChange,
}: PaperSizeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedPaper =
    paperSizes.find((paper) => paper.id === value) ?? paperSizes[0];

  return (
    <div className="relative border border-[#E9E4D9] bg-white p-4">
      <div className="mb-3 flex items-center gap-2">
        <FileText size={16} className="text-[#B42335]" />
        <p className="text-xs font-bold text-[#17243A]">Paper Size</p>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between border border-[#E9E4D9] bg-white px-3 py-2.5 text-left text-sm text-[#263B55] transition hover:border-[#B42335] focus:border-[#B42335] focus:outline-none"
      >
        <span>{selectedPaper.name}</span>

        <ChevronDown
          size={17}
          className={`text-[#737B85] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute left-4 right-4 top-[calc(100%-8px)] z-50 origin-top border border-[#E9E4D9] bg-white p-1 shadow-lg transition-all duration-200 ${
          isOpen
            ? "visible translate-y-2 scale-100 opacity-100"
            : "invisible translate-y-0 scale-95 opacity-0"
        }`}>
        {paperSizes.map((paper) => {
          const isSelected = paper.id === value;

          return (
            <button
              key={paper.id}
              type="button"
              onClick={() => {
                onChange(paper.id);
                setIsOpen(false);
              }}
              className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-sm transition ${
                isSelected
                  ? "bg-[#F7F4EF] font-semibold text-[#B42335]"
                  : "text-[#263B55] hover:bg-[#F7F4EF]"
              }`}>
              <span>{paper.name}</span>

              {isSelected && <Check size={16} className="text-[#B42335]" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
