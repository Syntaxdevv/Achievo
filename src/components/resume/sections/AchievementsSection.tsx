import type { ResumeAchievement } from "../../../types/resume";

type AchievementsSectionProps = {
  achievements: ResumeAchievement[];
  fontScale?: number;
};

export default function AchievementsSection({
  achievements,
  fontScale = 1,
}: AchievementsSectionProps) {
  return (
    <div className="space-y-3 text-left">
      {achievements.map((item, index) => (
        <div key={index}>
          <h4
            className="text-left font-bold leading-snug text-gray-900"
            style={{ fontSize: `${10 * fontScale}px` }}
          >
            {item.title || "Achievement"}
          </h4>

          {item.organization && (
            <p
              className="mt-0.5 text-left text-gray-700"
              style={{ fontSize: `${9 * fontScale}px` }}
            >
              {item.organization}
            </p>
          )}

          {item.date && (
            <p
              className="mt-0.5 text-left text-gray-500"
              style={{ fontSize: `${8.5 * fontScale}px` }}
            >
              {item.date}
            </p>
          )}

          {item.description && (
            <p
              className="mt-1 text-left leading-[1.55] text-gray-700"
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
