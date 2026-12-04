import type { ResumeData } from "../types/resume";

export const defaultResumeData: ResumeData = {
  personal: {
    name: "Alex Morgan",
    title: "Frontend Developer",
    email: "alexmorgan@email.com",
    phone: "+63 912 345 6789",
    location: "Manila, Philippines",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
    portfolio: "alexmorgan.dev",
    summary:
      "Detail-oriented Frontend Developer with experience creating responsive, accessible, and user-focused web applications. Skilled in translating design concepts into functional interfaces and collaborating with teams to deliver reliable digital experiences.",
  },

  experiences: [
    {
      role: "Frontend Developer",
      company: "Creative Studio",
      location: "Manila, Philippines",
      employmentType: "Full-time",
      startDate: "January 2024",
      endDate: "Present",
      description:
        "Developed responsive web interfaces and collaborated with designers to improve usability and consistency across digital products.",
      achievements:
        "Improved page responsiveness and helped maintain reusable UI components across multiple projects.",
    },
  ],

  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "University of Example",
      location: "Manila, Philippines",
      startDate: "2021",
      endDate: "2025",
      achievements:
        "Relevant coursework: Web Development, Database Systems, Software Engineering.",
    },
  ],

  technicalSkills: "React, TypeScript, JavaScript, HTML, CSS",
  softSkills: "Communication, Problem Solving, Teamwork",
  tools: "Git, GitHub, Figma, Visual Studio Code",

  projects: [],
  certifications: [],
  achievements: [],
  languages: [],
  volunteer: [],
  references: [],
};
