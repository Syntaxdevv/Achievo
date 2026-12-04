
import type { ResumeExperience } from "../../../types/resume";
import BulletList from "../shared/BulletList";

type ExperienceListProps = {
  experiences: ResumeExperience[];
  fontScale?: number;
};

export default function ExperienceList({
  experiences,
  fontScale = 1,
}: ExperienceListProps) {
  return (
    <div className="space-y-3 text-left">
      {experiences.map((item, index) => (
        <div key={index}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 text-left">
              <h4
                className="text-left font-bold leading-snug text-gray-900"
                style={{ fontSize: `${10.5 * fontScale}px` }}
              >
                {item.role || "Position"}
              </h4>

              <p
                className="mt-0.5 text-left font-medium text-gray-700"
                style={{ fontSize: `${9.5 * fontScale}px` }}
              >
                {item.company}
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

          {item.employmentType && (
            <p
              className="mt-1 text-left italic text-gray-500"
              style={{ fontSize: `${8.5 * fontScale}px` }}
            >
              {item.employmentType}
            </p>
          )}

          {item.description && (
            <p
              className="mt-1.5 text-left leading-[1.55] text-gray-700"
              style={{ fontSize: `${9.5 * fontScale}px` }}
            >
              {item.description}
            </p>
          )}

          {item.achievements && (
            <BulletList value={item.achievements} fontScale={fontScale} />
          )}
        </div>
      ))}
    </div>
  );
}
