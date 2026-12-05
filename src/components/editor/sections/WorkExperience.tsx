import { BriefcaseBusiness } from "lucide-react";
import type { ResumeExperience } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import TextArea from "../shared/TextArea";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type WorkExperienceProps = {
  experiences: ResumeExperience[];
  updateEntry: (
    section: "experiences",
    index: number,
    field: keyof ResumeExperience,
    value: string,
  ) => void;
  addEntry: (section: "experiences", entry: ResumeExperience) => void;
  removeEntry: (section: "experiences", index: number) => void;
};

const emptyExperience: ResumeExperience = {
  role: "",
  company: "",
  location: "",
  employmentType: "",
  startDate: "",
  endDate: "",
  description: "",
  achievements: "",
};

export default function WorkExperience({
  experiences,
  updateEntry,
  addEntry,
  removeEntry,
}: WorkExperienceProps) {
  return (
    <Section
      title="Work Experience"
      description="Highlight your previous roles, responsibilities, and measurable contributions."
      icon={<BriefcaseBusiness size={17} />}
    >
      {experiences.map((experience, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0"
        >
          <EntryHeading
            index={index}
            title={`Experience ${index + 1}`}
            onRemove={() => removeEntry("experiences", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Job Title"
              value={experience.role}
              onChange={(v) => updateEntry("experiences", index, "role", v)}
              placeholder="e.g. Frontend Developer"
            />

            <Field
              label="Company"
              value={experience.company}
              onChange={(v) => updateEntry("experiences", index, "company", v)}
              placeholder="Company name"
            />

            <Field
              label="Location"
              value={experience.location}
              onChange={(v) => updateEntry("experiences", index, "location", v)}
              placeholder="e.g. Angeles City, Philippines"
            />

            <Field
              label="Employment Type"
              value={experience.employmentType}
              onChange={(v) =>
                updateEntry("experiences", index, "employmentType", v)
              }
              placeholder="e.g. Full-time, Internship"
            />

            <Field
              label="Start Date"
              value={experience.startDate}
              onChange={(v) =>
                updateEntry("experiences", index, "startDate", v)
              }
              placeholder="e.g. January 2024"
            />

            <Field
              label="End Date"
              value={experience.endDate}
              onChange={(v) => updateEntry("experiences", index, "endDate", v)}
              placeholder="e.g. Present"
            />
          </div>

          <TextArea
            label="Job Description"
            value={experience.description}
            onChange={(v) =>
              updateEntry("experiences", index, "description", v)
            }
            rows={3}
            placeholder="Describe your main responsibilities."
          />

          <TextArea
            label="Key Achievements"
            value={experience.achievements}
            onChange={(v) =>
              updateEntry("experiences", index, "achievements", v)
            }
            rows={3}
            placeholder="Highlight your accomplishments and contributions."
          />
        </div>
      ))}

      <AddButton
        label="Add Work Experience"
        onClick={() => addEntry("experiences", { ...emptyExperience })}
      />
    </Section>
  );
}
