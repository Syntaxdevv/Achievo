
import { Code2 } from "lucide-react";
import Section from "../shared/EditorSection";
import TextArea from "../shared/TextArea";

type SkillsProps = {
  technicalSkills: string;
  softSkills: string;
  tools: string;
  updateSkills: (
    field: "technicalSkills" | "softSkills" | "tools",
    value: string,
  ) => void;
};

export default function Skills({
  technicalSkills,
  softSkills,
  tools,
  updateSkills,
}: SkillsProps) {
  return (
    <Section
      title="Skills"
      description="Showcase the technical abilities, strengths, and tools relevant to your target role."
      icon={<Code2 size={17} />}
    >
      <TextArea
        label="Technical Skills"
        value={technicalSkills}
        onChange={(v) => updateSkills("technicalSkills", v)}
        rows={3}
        placeholder="e.g. HTML, CSS, JavaScript, React, TypeScript"
      />

      <TextArea
        label="Soft Skills"
        value={softSkills}
        onChange={(v) => updateSkills("softSkills", v)}
        rows={3}
        placeholder="e.g. Communication, Problem Solving, Teamwork"
      />

      <TextArea
        label="Tools & Technologies"
        value={tools}
        onChange={(v) => updateSkills("tools", v)}
        rows={3}
        placeholder="e.g. Git, GitHub, VS Code, Figma"
      />
    </Section>
  );
}
