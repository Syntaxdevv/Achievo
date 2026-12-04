import { FolderKanban } from "lucide-react";
import type { ResumeProject } from "../../../types/resume";
import Section from "../shared/EditorSection";
import Field from "../shared/Field";
import TextArea from "../shared/TextArea";
import AddButton from "../shared/AddButton";
import EntryHeading from "../shared/EntryHeading";

type ProjectsProps = {
  projects: ResumeProject[];
  updateEntry: (
    section: "projects",
    index: number,
    field: keyof ResumeProject,
    value: string,
  ) => void;
  addEntry: (section: "projects", entry: ResumeProject) => void;
  removeEntry: (section: "projects", index: number) => void;
};

const emptyProject: ResumeProject = {
  name: "",
  role: "",
  description: "",
  technologies: "",
  url: "",
};

export default function Projects({
  projects,
  updateEntry,
  addEntry,
  removeEntry,
}: ProjectsProps) {
  return (
    <Section
      title="Projects"
      description="Showcase personal, academic, or professional projects that demonstrate your abilities."
      icon={<FolderKanban size={17} />}>
      {projects.map((project, index) => (
        <div
          key={index}
          className="space-y-4 border-b border-[#EEEAE3] pb-5 last:border-0 last:pb-0">
          <EntryHeading
            index={index}
            title={`Project ${index + 1}`}
            onRemove={() => removeEntry("projects", index)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Project Name"
              value={project.name}
              onChange={(v) => updateEntry("projects", index, "name", v)}
              placeholder="e.g. Personal Portfolio Website"
            />

            <Field
              label="Your Role"
              value={project.role}
              onChange={(v) => updateEntry("projects", index, "role", v)}
              placeholder="e.g. Frontend Developer"
            />

            <Field
              label="Project URL"
              value={project.url}
              onChange={(v) => updateEntry("projects", index, "url", v)}
              placeholder="https://..."
            />

            <Field
              label="Technologies Used"
              value={project.technologies}
              onChange={(v) =>
                updateEntry("projects", index, "technologies", v)
              }
              placeholder="e.g. React, TypeScript, Tailwind CSS"
            />
          </div>

          <TextArea
            label="Project Description"
            value={project.description}
            onChange={(v) => updateEntry("projects", index, "description", v)}
            rows={4}
            placeholder="Describe the project, its purpose, and your contributions."
          />
        </div>
      ))}

      <AddButton
        label="Add Project"
        onClick={() => addEntry("projects", { ...emptyProject })}
      />
    </Section>
  );
}
