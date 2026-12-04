import type { ResumeLanguage } from "../../../types/resume";

type LanguagesSectionProps = {
  languages: ResumeLanguage[];
  fontScale?: number;
};

export default function LanguagesSection({
  languages,
  fontScale = 1,
}: LanguagesSectionProps) {
  return (
    <div className="space-y-2 text-left">
      {languages.map((item, index) => (
        <div key={index} className="flex items-center justify-between gap-3">
          <p
            className="text-left font-medium text-gray-800"
            style={{ fontSize: `${9.5 * fontScale}px` }}
          >
            {item.name || "Language"}
          </p>

          {item.proficiency && (
            <p
              className="shrink-0 text-right text-gray-500"
              style={{ fontSize: `${8.5 * fontScale}px` }}
            >
              {item.proficiency}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
