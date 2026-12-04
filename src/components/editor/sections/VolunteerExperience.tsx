import { HeartHandshake } from "lucide-react";
import type { ResumeVolunteer } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import TextArea from "../shared/TextArea";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type VolunteerExperienceProps = {
  volunteer: ResumeVolunteer[];
  updateEntry: (
    section: "volunteer",
    index: number,
    field: keyof ResumeVolunteer,
    value: string,
  ) => void;
  addEntry: (section: "volunteer", entry: ResumeVolunteer) => void;
  removeEntry: (section: "volunteer", index: number) => void;
};

const emptyVolunteer: ResumeVolunteer = {
  role: "",
  organization: "",
  location: "",
  startDate: "",
  endDate: "",
  description: "",
};

export default function VolunteerExperience({
  volunteer,
  updateEntry,
  addEntry,
  removeEntry,
}: VolunteerExperienceProps) {
  return (
    <Section
      title="Volunteer Experience"
      description="Include community involvement, volunteer work, and meaningful contributions."
      icon={<HeartHandshake size={17} />}
      defaultOpen={false}
    >
      {volunteer.map((item, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0"
        >
          <EntryHeading
            index={index}
            title={`Volunteer Experience ${index + 1}`}
            onRemove={() => removeEntry("volunteer", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Position / Role"
              value={item.role}
              onChange={(v) => updateEntry("volunteer", index, "role", v)}
              placeholder="e.g. Community Volunteer"
            />

            <Field
              label="Organization"
              value={item.organization}
              onChange={(v) =>
                updateEntry("volunteer", index, "organization", v)
              }
              placeholder="Organization name"
            />

            <Field
              label="Location"
              value={item.location}
              onChange={(v) => updateEntry("volunteer", index, "location", v)}
              placeholder="e.g. Angeles City, Philippines"
            />

            <Field
              label="Start Date"
              value={item.startDate}
              onChange={(v) => updateEntry("volunteer", index, "startDate", v)}
              placeholder="e.g. January 2024"
            />

            <Field
              label="End Date"
              value={item.endDate}
              onChange={(v) => updateEntry("volunteer", index, "endDate", v)}
              placeholder="e.g. Present"
            />
          </div>

          <TextArea
            label="Description"
            value={item.description}
            onChange={(v) => updateEntry("volunteer", index, "description", v)}
            rows={3}
            placeholder="Describe your responsibilities and contributions."
          />
        </div>
      ))}

      <AddButton
        label="Add Volunteer Experience"
        onClick={() => addEntry("volunteer", { ...emptyVolunteer })}
      />
    </Section>
  );
}
