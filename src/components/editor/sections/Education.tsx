import { GraduationCap } from "lucide-react";
import type { ResumeEducation } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import TextArea from "../shared/TextArea";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type EducationProps = {
  education: ResumeEducation[];
  updateEntry: (
    section: "education",
    index: number,
    field: keyof ResumeEducation,
    value: string,
  ) => void;
  addEntry: (section: "education", entry: ResumeEducation) => void;
  removeEntry: (section: "education", index: number) => void;
};

const emptyEducation: ResumeEducation = {
  degree: "",
  school: "",
  location: "",
  startDate: "",
  endDate: "",
  achievements: "",
};

export default function Education({
  education,
  updateEntry,
  addEntry,
  removeEntry,
}: EducationProps) {
  return (
    <Section
      title="Education"
      description="Add your academic background, qualifications, and relevant achievements."
      icon={<GraduationCap size={17} />} >
      {education.map((item, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0"
        >
          <EntryHeading
            index={index}
            title={`Education ${index + 1}`}
            onRemove={() => removeEntry("education", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Degree / Qualification"
              value={item.degree}
              onChange={(v) => updateEntry("education", index, "degree", v)}
              placeholder="e.g. BS Information Technology"
            />

            <Field
              label="School / Institution"
              value={item.school}
              onChange={(v) => updateEntry("education", index, "school", v)}
              placeholder="School name"
            />

            <Field
              label="Location"
              value={item.location}
              onChange={(v) => updateEntry("education", index, "location", v)}
              placeholder="e.g. Angeles City, Philippines"
            />

            <Field
              label="Start Date"
              value={item.startDate}
              onChange={(v) => updateEntry("education", index, "startDate", v)}
              placeholder="e.g. 2022"
            />

            <Field
              label="End Date"
              value={item.endDate}
              onChange={(v) => updateEntry("education", index, "endDate", v)}
              placeholder="e.g. 2026"
            />
          </div>

          <TextArea
            label="Academic Achievements"
            value={item.achievements}
            onChange={(v) => updateEntry("education", index, "achievements", v)}
            rows={3}
            placeholder="Add honors, awards, relevant coursework, or academic accomplishments."
          />
        </div>
      ))}

      <AddButton
        label="Add Education"
        onClick={() => addEntry("education", { ...emptyEducation })}
      />
    </Section>
  );
}
