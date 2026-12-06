
import type { ResumeStyle } from "../../../types/resume";

type SkillsSectionProps = {
  technicalSkills: string;
  softSkills: string;
  tools: string;
  style?: ResumeStyle;
  fontScale?: number;
  textColor?: string;
  headingColor?: string;
  accentColor?: string;
};

function formatSkills(value: string): string[] {
  return value
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

type SkillGroupProps = {
  title: string;
  value: string;
  fontScale: number;
  textColor: string;
  headingColor: string;
  accentColor: string;
};

function SkillGroup({
  title,
  value,
  fontScale,
  textColor,
  headingColor,
  accentColor,
}: SkillGroupProps) {
  const skills = formatSkills(value);

  if (skills.length === 0) return null;

  return (
    <div className="mb-2.5">
      <h4
        className="mb-1 font-bold"
        style={{
          fontSize: `${10 * fontScale}px`,
          color: headingColor,
        }}
      >
        {title}
      </h4>

      <p
        className="leading-[1.5]"
        style={{
          fontSize: `${9.5 * fontScale}px`,
          color: textColor,
        }}
      >
        {skills.map((skill, index) => (
          <span key={`${skill}-${index}`}>
            {skill}
            {index < skills.length - 1 && (
              <span style={{ color: accentColor }}>
                {" · "}
              </span>
            )}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function SkillsSection({
  technicalSkills,
  softSkills,
  tools,
  style,
  fontScale = 1,
  textColor,
  headingColor,
  accentColor,
}: SkillsSectionProps) {
  const isModern = style === "modern";

  const finalTextColor =
    textColor ?? (isModern ? "#CBD5E1" : "#374151");

  const finalHeadingColor =
    headingColor ?? (isModern ? "#FFFFFF" : "#111827");

  const finalAccentColor =
    accentColor ?? (isModern ? "#94A3B8" : "#64748B");

  return (
    <div className="text-left">
      <SkillGroup
        title="Technical Skills"
        value={technicalSkills}
        fontScale={fontScale}
        textColor={finalTextColor}
        headingColor={finalHeadingColor}
        accentColor={finalAccentColor}
      />

      <SkillGroup
        title="Soft Skills"
        value={softSkills}
        fontScale={fontScale}
        textColor={finalTextColor}
        headingColor={finalHeadingColor}
        accentColor={finalAccentColor}
      />

      <SkillGroup
        title="Tools & Technologies"
        value={tools}
        fontScale={fontScale}
        textColor={finalTextColor}
        headingColor={finalHeadingColor}
        accentColor={finalAccentColor}
      />
    </div>
  );
}
