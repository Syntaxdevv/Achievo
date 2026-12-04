import { Languages as LanguagesIcon } from "lucide-react";
import type { ResumeLanguage } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type LanguagesProps = {
  languages: ResumeLanguage[];
  updateEntry: (
    section: "languages",
    index: number,
    field: keyof ResumeLanguage,
    value: string,
  ) => void;
  addEntry: (section: "languages", entry: ResumeLanguage) => void;
  removeEntry: (section: "languages", index: number) => void;
};

const emptyLanguage: ResumeLanguage = {
  name: "",
  proficiency: "",
};

const proficiencyOptions = [
  "Native",
  "Fluent",
  "Advanced",
  "Intermediate",
  "Basic",
];

export default function Languages({
  languages,
  updateEntry,
  addEntry,
  removeEntry,
}: LanguagesProps) {
  return (
    <Section
      title="Languages"
      description="List the languages you speak and your level of proficiency."
      icon={<LanguagesIcon size={17} />}
      defaultOpen={false}
    >
      {languages.map((language, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0"
        >
          <EntryHeading
            index={index}
            title={`Language ${index + 1}`}
            onRemove={() => removeEntry("languages", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Language"
              value={language.name}
              onChange={(v) => updateEntry("languages", index, "name", v)}
              placeholder="e.g. English"
            />

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#555D66]">
                Proficiency
              </label>

              <select
                value={language.proficiency}
                onChange={(event) =>
                  updateEntry(
                    "languages",
                    index,
                    "proficiency",
                    event.target.value,
                  )
                }
                className="w-full rounded-sm border border-[#E5E1DA] bg-white px-3 py-2.5 text-sm text-[#252923] outline-none transition focus:border-[#B42335]">
                <option value="">Select proficiency</option>

                {proficiencyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      ))}

      <AddButton
        label="Add Language"
        onClick={() => addEntry("languages", { ...emptyLanguage })}
      />
    </Section>
  );
}
