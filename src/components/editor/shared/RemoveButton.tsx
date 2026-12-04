
import { Trash2 } from "lucide-react";

type RemoveButtonProps = {
  onClick: () => void;
};

export default function RemoveButton({ onClick }: RemoveButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 text-xs font-medium text-[#858B91] transition hover:text-[#B42335]">
      <Trash2 size={14} />
      Remove
    </button>
  );
}
