
export type ResumeStyle =
  | "classic"
  | "modern"
  | "minimal"
  | "executive"
  | "creative"
  | "essential"
  | "nordic"
  | "compact"
  | "academic"
  | "tech"
  | "portfolio"
  | "elegant"
  | "swiss"
  | "corporate"
  | "monochrome"
  | "graduate"
  | "meridian"
  | "asymmetric";
  
export type ResumePersonal = {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  website?: string;
  summary: string;
  photo?: string;
};

export type ResumeExperience = {
  role: string;
  company: string;
  location: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string;
};

export type ResumeEducation = {
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  achievements: string;
};

export type ResumeProject = {
  name: string;
  role: string;
  description: string;
  technologies: string;
  url: string;
};

export type ResumeCertification = {
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialUrl: string;
};

export type ResumeAchievement = {
  title: string;
  organization: string;
  date: string;
  description: string;
};

export type ResumeLanguage = {
  name: string;
  proficiency: string;
};

export type ResumeVolunteer = {
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type ResumeReference = {
  name: string;
  position: string;
  organization: string;
  relationship: string;
  phone: string;
  email: string;
};

export type ResumeData = {
  personal: ResumePersonal;
  experiences: ResumeExperience[];
  education: ResumeEducation[];
  technicalSkills: string;
  softSkills: string;
  tools: string;
  projects: ResumeProject[];
  certifications: ResumeCertification[];
  achievements: ResumeAchievement[];
  languages: ResumeLanguage[];
  volunteer: ResumeVolunteer[];
  references: ResumeReference[];
};
