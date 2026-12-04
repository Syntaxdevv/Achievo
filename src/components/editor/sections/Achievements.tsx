import { Trophy } from "lucide-react";
import type { ResumeAchievement } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import TextArea from "../shared/TextArea";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type AchievementsProps = {
  achievements: ResumeAchievement[];
  updateEntry: (
    section: "achievements",
    index: number,
    field: keyof ResumeAchievement,
    value: string,
  ) => void;
  addEntry: (section: "achievements", entry: ResumeAchievement) => void;
  removeEntry: (section: "achievements", index: number) => void;
};

const emptyAchievement: ResumeAchievement = {
  title: "",
  organization: "",
  date: "",
  description: "",
};

export default function Achievements({
  achievements,
  updateEntry,
  addEntry,
  removeEntry,
}: AchievementsProps) {
  return (
    <Section
      title="Achievements & Awards"
      description="Highlight awards, recognitions, milestones, and other notable accomplishments."
      icon={<Trophy size={17} />}
      defaultOpen={false}>
      {achievements.map((achievement, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0"
        >
          <EntryHeading
            index={index}
            title={`Achievement ${index + 1}`}
            onRemove={() => removeEntry("achievements", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Achievement / Award Title"
              value={achievement.title}
              onChange={(v) => updateEntry("achievements", index, "title", v)}
              placeholder="e.g. Dean's Lister"
            />

            <Field
              label="Organization"
              value={achievement.organization}
              onChange={(v) =>
                updateEntry("achievements", index, "organization", v)
              }
              placeholder="e.g. University Name"
            />

            <Field
              label="Date"
              value={achievement.date}
              onChange={(v) => updateEntry("achievements", index, "date", v)}
              placeholder="e.g. March 2025"
            />
          </div>

          <TextArea
            label="Description"
            value={achievement.description}
            onChange={(v) =>
              updateEntry("achievements", index, "description", v)
            }
            rows={3}
            placeholder="Describe the achievement and why it is significant."
          />
        </div>
      ))}

      <AddButton
        label="Add Achievement"
        onClick={() => addEntry("achievements", { ...emptyAchievement })}
      />
    </Section>
  );
}
