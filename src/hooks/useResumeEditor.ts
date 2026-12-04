import { useMemo, useState } from "react";
import type {
  ResumeData,
  ResumeExperience,
  ResumeEducation,
  ResumeProject,
  ResumeCertification,
  ResumeAchievement,
  ResumeLanguage,
  ResumeVolunteer,
  ResumeReference,
} from "../types/resume";
import { emptyResume } from "../types/emptyResume";

type ResumeEntryMap = {
  experiences: ResumeExperience;
  education: ResumeEducation;
  projects: ResumeProject;
  certifications: ResumeCertification;
  achievements: ResumeAchievement;
  languages: ResumeLanguage;
  volunteer: ResumeVolunteer;
  references: ResumeReference;
};

type ResumeEntrySection = keyof ResumeEntryMap;

export function useResumeEditor() {
  const [data, setData] = useState<ResumeData>(emptyResume);

  const updatePersonal = (
    field: keyof ResumeData["personal"],
    value: string,
  ) => {
    setData((previous) => ({
      ...previous,
      personal: {
        ...previous.personal,
        [field]: value,
      },
    }));
  };

  const updateEntry = <K extends ResumeEntrySection>(
    section: K,
    index: number,
    field: keyof ResumeEntryMap[K],
    value: string,
  ) => {
    setData((previous) => ({
      ...previous,
      [section]: previous[section].map((entry, entryIndex) =>
        entryIndex === index ? { ...entry, [field]: value } : entry,
      ),
    }));
  };

  const addEntry = <K extends ResumeEntrySection>(
    section: K,
    entry: ResumeEntryMap[K],
  ) => {
    setData((previous) => ({
      ...previous,
      [section]: [...previous[section], entry],
    }));
  };

  const removeEntry = <K extends ResumeEntrySection>(
    section: K,
    index: number,
  ) => {
    setData((previous) => ({
      ...previous,
      [section]: previous[section].filter(
        (_, entryIndex) => entryIndex !== index,
      ),
    }));
  };

  const completion = useMemo(() => {
    const fields = [
      data.personal.name,
      data.personal.email,
      data.personal.phone,
      data.personal.title,
      data.personal.location,
      data.personal.summary,
      data.experiences.length > 0,
      data.education.length > 0,
      data.technicalSkills.trim().length > 0,
    ];

    const completed = fields.filter((field) =>
      typeof field === "boolean" ? field : field.trim().length > 0,
    ).length;

    return Math.round((completed / fields.length) * 100);
  }, [data]);

  return {
    data,
    setData,
    updatePersonal,
    updateEntry,
    addEntry,
    removeEntry,
    completion,
  };
}
