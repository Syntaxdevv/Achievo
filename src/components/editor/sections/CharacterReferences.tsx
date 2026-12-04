import { Users } from "lucide-react";
import type { ResumeReference } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type CharacterReferencesProps = {
  references: ResumeReference[];
  updateEntry: (
    section: "references",
    index: number,
    field: keyof ResumeReference,
    value: string,
  ) => void;
  addEntry: (section: "references", entry: ResumeReference) => void;
  removeEntry: (section: "references", index: number) => void;
};

const emptyReference: ResumeReference = {
  name: "",
  position: "",
  organization: "",
  relationship: "",
  phone: "",
  email: "",
};

export default function CharacterReferences({
  references,
  updateEntry,
  addEntry,
  removeEntry,
}: CharacterReferencesProps) {
  return (
    <Section
      title="Character References"
      description="Add professional or academic contacts who can speak about your qualifications. Make sure you have their permission before sharing their contact details."
      icon={<Users size={17} />}
      defaultOpen={false}>
      {references.map((reference, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0">
          <EntryHeading
            index={index}
            title={`Reference ${index + 1}`}
            onRemove={() => removeEntry("references", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Full Name"
              value={reference.name}
              onChange={(v) => updateEntry("references", index, "name", v)}
              placeholder="e.g. Alex Morgan"
            />

            <Field
              label="Position / Job Title"
              value={reference.position}
              onChange={(v) => updateEntry("references", index, "position", v)}
              placeholder="e.g. Project Manager"
            />

            <Field
              label="Organization"
              value={reference.organization}
              onChange={(v) =>
                updateEntry("references", index, "organization", v)
              }
              placeholder="Company or institution"
            />

            <Field
              label="Relationship"
              value={reference.relationship}
              onChange={(v) =>
                updateEntry("references", index, "relationship", v)
              }
              placeholder="e.g. Former Supervisor"
            />

            <Field
              label="Phone Number"
              value={reference.phone}
              onChange={(v) => updateEntry("references", index, "phone", v)}
              placeholder="Contact number"
            />

            <Field
              label="Email Address"
              type="email"
              value={reference.email}
              onChange={(v) => updateEntry("references", index, "email", v)}
              placeholder="name@example.com"
            />
          </div>
        </div>
      ))}

      <AddButton
        label="Add Reference"
        onClick={() => addEntry("references", { ...emptyReference })}
      />
    </Section>
  );
}
