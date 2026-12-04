import { Trash2 } from "lucide-react";

type EntryHeadingProps = {
  index: number;
  title: string;
  onRemove: () => void;
};

export default function EntryHeading({
  index,
  title,
  onRemove,
}: EntryHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-xs font-bold text-[#263B55]">
        {title || `Entry ${index + 1}`}
      </p>

      <button
        type="button"
        onClick={onRemove}
        className="inline-flex items-center gap-1 text-xs font-medium text-[#858B91] transition hover:text-[#B42335]" >
        <Trash2 size={14} />
        Remove
      </button>
    </div>
  );
}
