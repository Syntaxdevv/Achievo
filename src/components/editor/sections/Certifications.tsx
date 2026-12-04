import { Award } from "lucide-react";
import type { ResumeCertification } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type CertificationsProps = {
  certifications: ResumeCertification[];
  updateEntry: (
    section: "certifications",
    index: number,
    field: keyof ResumeCertification,
    value: string,
  ) => void;
  addEntry: (section: "certifications", entry: ResumeCertification) => void;
  removeEntry: (section: "certifications", index: number) => void;
};

const emptyCertification: ResumeCertification = {
  name: "",
  issuer: "",
  issueDate: "",
  expiryDate: "",
  credentialUrl: "",
};

export default function Certifications({
  certifications,
  updateEntry,
  addEntry,
  removeEntry,
}: CertificationsProps) {
  return (
    <Section
      title="Certifications & Licenses"
      description="Include relevant certifications, licenses, and professional credentials."
      icon={<Award size={17} />}>
      {certifications.map((certification, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0">
          <EntryHeading
            index={index}
            title={`Certification ${index + 1}`}
            onRemove={() => removeEntry("certifications", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Certification Name"
              value={certification.name}
              onChange={(v) => updateEntry("certifications", index, "name", v)}
              placeholder="e.g. AWS Certified Cloud Practitioner"
            />

            <Field
              label="Issuing Organization"
              value={certification.issuer}
              onChange={(v) =>
                updateEntry("certifications", index, "issuer", v)
              }
              placeholder="e.g. Amazon Web Services"
            />

            <Field
              label="Issue Date"
              value={certification.issueDate}
              onChange={(v) =>
                updateEntry("certifications", index, "issueDate", v)
              }
              placeholder="e.g. January 2025"
            />

            <Field
              label="Expiry Date"
              value={certification.expiryDate}
              onChange={(v) =>
                updateEntry("certifications", index, "expiryDate", v)
              }
              placeholder="e.g. January 2028 or No Expiry"
            />

            <div className="sm:col-span-2">
              <Field
                label="Credential URL"
                value={certification.credentialUrl}
                onChange={(v) =>
                  updateEntry("certifications", index, "credentialUrl", v)
                }
                placeholder="https://..."
              />
            </div>
          </div>
        </div>
      ))}

      <AddButton
        label="Add Certification"
        onClick={() => addEntry("certifications", { ...emptyCertification })}
      />
    </Section>
  );
}
