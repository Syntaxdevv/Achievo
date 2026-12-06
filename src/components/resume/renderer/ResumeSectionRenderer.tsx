import type { ReactNode, CSSProperties } from "react";
import type { ResumeData, ResumeStyle } from "../../../types/resume";
import type { ResumeSectionKey, TemplateConfig } from "../../../types/template";
import ContactDetails from "../shared/ContactDetails";
import SkillsSection from "../shared/SkillsSection";
import ExperienceList from "../sections/ExperienceList";
import EducationList from "../sections/EducationList";
import ProjectsSection from "../sections/ProjectsSection";
import CertificationsSection from "../sections/CertificationsSection";
import AchievementsSection from "../sections/AchievementsSection";
import LanguagesSection from "../sections/LanguagesSection";
import VolunteerSection from "../sections/VolunteerSection";
import ReferencesSection from "../sections/ReferencesSection";

type Props = {
  section: ResumeSectionKey;
  data: ResumeData;
  style: ResumeStyle;
  config: TemplateConfig;
  sidebar?: boolean;
  fontScale?: number;
};

const titles: Record<ResumeSectionKey, string> = {
  contact: "Contact",
  skills: "Skills",
  summary: "Professional Summary",
  experience: "Work Experience",
  education: "Education",
  projects: "Projects",
  certifications: "Certifications & Licenses",
  achievements: "Achievements & Awards",
  languages: "Languages",
  volunteer: "Volunteer Experience",
  references: "References",
};

function isDark(hex: string) {
  const value = hex.replace("#", "");

  if (!/^[0-9a-f]{6}$/i.test(value)) {
    return false;
  }

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5;
}

export default function ResumeSectionRenderer({
  section,
  data,
  style,
  config,
  sidebar = false,
  fontScale = 1,
}: Props) {
  const { personal } = data;

  const darkSidebar = isDark(config.colors.sidebar);

  const textColor = sidebar && darkSidebar ? "#FFFFFF" : config.colors.text;

  const headingColor =
    sidebar && darkSidebar ? "#FFFFFF" : config.colors.accent;

  let content: ReactNode = null;

  switch (section) {
    case "contact":
      if (
        !personal.email &&
        !personal.phone &&
        !personal.location &&
        !personal.linkedin &&
        !personal.github &&
        !personal.portfolio &&
        !personal.website
      )
        return null;

      content = (
        <ContactDetails
          personal={personal}
          style={style}
          fontScale={fontScale}
          layout={sidebar ? "column" : "row"}
          textColor={textColor}
          labelColor={headingColor}
        />
      );
      break;

    case "skills":
      if (!data.technicalSkills && !data.softSkills && !data.tools) {
        return null;
      }

      content = (
        <SkillsSection
          technicalSkills={data.technicalSkills}
          softSkills={data.softSkills}
          tools={data.tools}
          style={style}
          fontScale={fontScale}
          textColor={textColor}
          headingColor={headingColor}
          accentColor={config.colors.accent}
        />
      );
      break;

    case "summary":
      if (!personal.summary) return null;

      content = (
        <p
          className="leading-[1.65]"
          style={{
            fontSize: `${config.typography.bodySize * fontScale}px`,
            color: textColor,
          }}
        >
          {personal.summary}
        </p>
      );
      break;

    case "experience":
      if (!data.experiences.length) return null;

      content = (
        <ExperienceList experiences={data.experiences} fontScale={fontScale} />
      );
      break;

    case "education":
      if (!data.education.length) return null;

      content = (
        <EducationList education={data.education} fontScale={fontScale} />
      );
      break;

    case "projects":
      if (!data.projects.length) return null;

      content = (
        <ProjectsSection
          projects={data.projects}
          style={style}
          fontScale={fontScale}
        />
      );
      break;

    case "certifications":
      if (!data.certifications.length) return null;

      content = (
        <CertificationsSection
          certifications={data.certifications}
          fontScale={fontScale}
        />
      );
      break;

    case "achievements":
      if (!data.achievements.length) return null;

      content = (
        <AchievementsSection
          achievements={data.achievements}
          fontScale={fontScale}
        />
      );
      break;

    case "languages":
      if (!data.languages.length) return null;

      content = (
        <LanguagesSection languages={data.languages} fontScale={fontScale} />
      );
      break;

    case "volunteer":
      if (!data.volunteer.length) return null;

      content = (
        <VolunteerSection volunteer={data.volunteer} fontScale={fontScale} />
      );
      break;

    case "references":
      if (!data.references.length) return null;

      content = (
        <ReferencesSection references={data.references} fontScale={fontScale} />
      );
      break;
  }

  if (!content) return null;

  const sectionStyle = config.sectionStyle ?? "classic";

  const headingClasses: Record<string, string> = {
    classic: "border-b pb-2",
    underline: "border-b-2 pb-2",
    "accent-bar": "border-l-4 pl-3",
    boxed: "border px-2 py-2",
    minimal: "pb-2",
    numbered: "border-b pb-2",
  };

  const sectionNumber = config.sections.main.indexOf(section) + 1;

  const headingCSS: CSSProperties = {
    color: headingColor,
    borderColor: config.colors.accent,
    fontSize: `${config.typography.headingSize * fontScale}px`,
  };

  const heading = (
    <h2
      className={`mb-3 font-bold tracking-wide uppercase ${
        style === "monochrome" ? "tracking-[0.12em]" : ""
      } ${headingClasses[sectionStyle] ?? "border-b pb-2"}`}
      style={headingCSS}
    >
      {sectionStyle === "numbered" && (
        <span className="mr-2 opacity-60">
          {String(
            sidebar
              ? config.sections.sidebar.indexOf(section) + 1
              : sectionNumber,
          ).padStart(2, "0")}
          .
        </span>
      )}

      {titles[section]}
    </h2>
  );

  return (
    <section className="mb-5 min-w-0 text-left">
      {heading}

      <div style={{ color: textColor }}>{content}</div>
    </section>
  );
}
