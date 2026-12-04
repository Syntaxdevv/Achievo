import { Plus } from "lucide-react";

type AddButtonProps = {
  label: string;
  onClick: () => void;
};

export default function AddButton({ label, onClick }: AddButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 border border-dashed border-[#D9D4CB] px-4 py-2.5 text-xs font-semibold text-[#263B55] transition hover:border-[#B42335] hover:text-[#B42335]" >
      <Plus size={15} />
      {label}
    </button>
  );
}
