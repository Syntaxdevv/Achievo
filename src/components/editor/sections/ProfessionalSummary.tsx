import { FileText } from "lucide-react";
import type { ResumeData } from "../../../types/resume";
import Section from "../shared/EditorSection";
import TextArea from "../shared/TextArea";

type ProfessionalSummaryProps = {
  summary: string;
  updatePersonal: (field: keyof ResumeData["personal"], value: string) => void;
};

export default function ProfessionalSummary({
  summary,
  updatePersonal,
}: ProfessionalSummaryProps) {
  return (
    <Section
      title="Professional Summary"
      description="A concise overview of your experience, strengths, and career direction."
      icon={<FileText size={17} />} >
      <TextArea
        label="Summary"
        value={summary}
        onChange={(v) => updatePersonal("summary", v)}
        rows={5}
        placeholder="Write a short professional introduction highlighting your relevant experience, strengths, and career goals."
      />
    </Section>
  );
}
