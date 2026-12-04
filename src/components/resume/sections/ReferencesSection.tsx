import type { ResumeReference } from "../../../types/resume";

type ReferencesSectionProps = {
  references: ResumeReference[];
  fontScale?: number;
};

export default function ReferencesSection({
  references,
  fontScale = 1,
}: ReferencesSectionProps) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-left">
      {references.map((item, index) => (
        <div key={index}>
          <h4
            className="text-left font-bold leading-snug text-gray-900"
            style={{ fontSize: `${14 * fontScale}px` }}>
            {item.name || "Reference Name"}
          </h4>

          {item.position && (
            <p
              className="mt-0.5 text-left text-gray-700"
              style={{ fontSize: `${12 * fontScale}px` }}>
              {item.position}
            </p>
          )}

          {item.organization && (
            <p
              className="text-left text-gray-600"
              style={{ fontSize: `${12 * fontScale}px` }}>
              {item.organization}
            </p>
          )}

          {item.relationship && (
            <p
              className="mt-0.5 text-left italic text-gray-500"
              style={{ fontSize: `${11 * fontScale}px` }}
            >
              {item.relationship}
            </p>
          )}

          {item.phone && (
            <p
              className="mt-1 text-left text-gray-600"
              style={{ fontSize: `${11 * fontScale}px` }}>
              {item.phone}
            </p>
          )}

          {item.email && (
            <p
              className="break-all text-left text-gray-600"
              style={{ fontSize: `${11 * fontScale}px` }}
            >
              {item.email}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
