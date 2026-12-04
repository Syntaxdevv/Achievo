import type { ResumeEducation } from "../../../types/resume";

type EducationListProps = {
  education: ResumeEducation[];
  fontScale?: number;
};

export default function EducationList({
  education,
  fontScale = 1,
}: EducationListProps) {
  return (
    <div className="space-y-3 text-left">
      {education.map((item, index) => (
        <div key={index}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 text-left">
              <h4
                className="text-left font-bold leading-snug text-gray-900"
                style={{ fontSize: `${10.5 * fontScale}px` }}
              >
                {item.degree || "Degree"}
              </h4>

              <p
                className="mt-0.5 text-left text-gray-700"
                style={{ fontSize: `${9.5 * fontScale}px` }}
              >
                {item.school}
                {item.location ? ` · ${item.location}` : ""}
              </p>
            </div>

            <p
              className="shrink-0 text-right text-gray-500"
              style={{ fontSize: `${8.5 * fontScale}px` }}
            >
              {[item.startDate, item.endDate].filter(Boolean).join(" – ")}
            </p>
          </div>

          {item.achievements && (
            <p
              className="mt-1.5 text-left leading-[1.55] text-gray-700"
              style={{ fontSize: `${9.5 * fontScale}px` }}
            >
              {item.achievements}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
