import type { ResumeVolunteer } from "../../../types/resume";

type VolunteerSectionProps = {
  volunteer: ResumeVolunteer[];
  fontScale?: number;
};

export default function VolunteerSection({
  volunteer,
  fontScale = 1,
}: VolunteerSectionProps) {
  return (
    <div className="space-y-3 text-left">
      {volunteer.map((item, index) => (
        <div key={index}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 text-left">
              <h4
                className="text-left font-bold leading-snug text-gray-900"
                style={{ fontSize: `${10 * fontScale}px` }}
              >
                {item.role || "Volunteer Role"}
              </h4>

              <p
                className="mt-0.5 text-left text-gray-700"
                style={{ fontSize: `${9 * fontScale}px` }}
              >
                {item.organization}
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

          {item.description && (
            <p
              className="mt-1.5 text-left leading-[1.55] text-gray-700"
              style={{ fontSize: `${9.5 * fontScale}px` }}
            >
              {item.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
