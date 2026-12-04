interface BulletListProps {
  value: string;
  fontScale?: number;
}

export default function BulletList({ value, fontScale = 1 }: BulletListProps) {
  const items = value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!items.length) return null;

  return (
    <ul
      className="mt-1.5 list-disc space-y-0.5 pl-4 text-left leading-[1.5] text-gray-700"
      style={{ fontSize: `${9.5 * fontScale}px` }}>
      {items.map((item, index) => (
        <li key={index}>{item.replace(/^[-•]\s*/, "")}</li>
      ))}
    </ul>
  );
}
