import type { ResumeData, ResumeStyle } from "./resume";

export const templateStyles: Record<number, ResumeStyle> = {
  1: "classic",
  2: "modern",
  3: "minimal",
  4: "executive",
  5: "creative",
  6: "essential",
};

export const emptyResume: ResumeData = {
  personal: {
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    linkedin: "",
    github: "",
    portfolio: "",
    website: "",
  },
  experiences: [],
  education: [],
  technicalSkills: "",
  softSkills: "",
  tools: "",
  projects: [],
  certifications: [],
  achievements: [],
  languages: [],
  volunteer: [],
  references: [],
};
