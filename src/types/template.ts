
import type { ResumeStyle } from "./resume";

export type ResumeSectionKey =
  | "contact"
  | "skills"
  | "summary"
  | "experience"
  | "education"
  | "projects"
  | "certifications"
  | "achievements"
  | "languages"
  | "volunteer"
  | "references";

export type ResumeLayout = "single-column" | "two-column";

export type TemplateHeaderStyle =
  | "classic"
  | "centered"
  | "split"
  | "sidebar"
  | "editorial"
  | "compact";

export type TemplateSectionStyle =
  | "classic"
  | "underline"
  | "accent-bar"
  | "boxed"
  | "minimal"
  | "numbered";

export type TemplateSpacing =
  | "compact"
  | "comfortable"
  | "spacious";

export interface TemplateConfig {
  id: ResumeStyle;
  name: string;
  description: string;

  layout: ResumeLayout;

  headerStyle?: TemplateHeaderStyle;
  sectionStyle?: TemplateSectionStyle;
  spacing?: TemplateSpacing;

  columns: {
    sidebar: number;
    main: number;
  };

  colors: {
    background: string;
    sidebar: string;
    text: string;
    accent: string;
  };

  typography: {
    fontFamily: string;
    nameSize: number;
    bodySize: number;
    headingSize: number;
  };

  sections: {
    sidebar: ResumeSectionKey[];
    main: ResumeSectionKey[];
  };
}
