import type { ResumeStyle } from "../../../types/resume";

type SkillsSectionProps = {
  technicalSkills: string;
  softSkills: string;
  tools: string;
  style: ResumeStyle;
  fontScale?: number;
};

function formatSkills(value: string) {
  return value
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

type SkillGroupProps = {
  title: string;
  value: string;
  style: ResumeStyle;
  fontScale: number;
};

function SkillGroup({ title, value, style, fontScale }: SkillGroupProps) {
  const skills = formatSkills(value);

  if (skills.length === 0) return null;

  return (
    <div className="mb-2.5">
      <h4
        className={`mb-1 font-bold ${
          style === "modern" ? "text-white" : "text-gray-900"
        }`}
        style={{ fontSize: `${10 * fontScale}px` }}>
        {title}
      </h4>

      <p
        className={`leading-[1.5] ${
          style === "modern" ? "text-slate-300" : "text-gray-700"
        }`}
        style={{ fontSize: `${9.5 * fontScale}px` }}>
        {skills.join(" · ")}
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
}: SkillsSectionProps) {
  return (
    <div className="text-left">
      <SkillGroup
        title="Technical Skills"
        value={technicalSkills}
        style={style}
        fontScale={fontScale}
      />

      <SkillGroup
        title="Soft Skills"
        value={softSkills}
        style={style}
        fontScale={fontScale}
      />

      <SkillGroup
        title="Tools & Technologies"
        value={tools}
        style={style}
        fontScale={fontScale}
      />
    </div>
  );
}
