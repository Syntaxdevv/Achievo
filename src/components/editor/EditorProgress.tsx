type EditorProgressProps = {
  completion: number;
};

export default function EditorProgress({
  completion,
}: EditorProgressProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide text-[#555D66]">
          RESUME COMPLETION
        </span>

        <span className="text-xs font-bold text-[#B42335]">
          {completion}%
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E9E4D9]">
        <div
          className="h-full rounded-full bg-[#B42335] transition-all duration-300"
          style={{ width: `${completion}%` }}
        />
      </div>
    </div>
  );
}
