
import type { ResumeData, ResumeStyle } from "./resume";

export const templateStyles: Record<number, ResumeStyle> = {
  1: "classic",
  2: "modern",
  3: "minimal",
  4: "executive",
  5: "creative",
  6: "essential",
  7: "nordic",
  8: "compact",
  9: "academic",
  10: "tech",
  11: "portfolio",
  12: "elegant",
  13: "swiss",
  14: "corporate",
  15: "monochrome",
  16: "graduate",
  17: "meridian",
  18: "asymmetric",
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
