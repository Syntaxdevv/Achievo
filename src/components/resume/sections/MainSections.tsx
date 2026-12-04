import type { ResumeData, ResumeStyle } from "../../../types/resume";
import ResumeSection from "../shared/ResumeSection";
import ExperienceList from "./ExperienceList";
import EducationList from "./EducationList";
import ProjectsSection from "./ProjectsSection";

type MainSectionsProps = {
  data: ResumeData;
  style: ResumeStyle;
  fontScale?: number;
};

export default function MainSections({
  data,
  style,
  fontScale = 1,
}: MainSectionsProps) {
  return (
    <div className="space-y-4 text-left">
      {data.personal.summary && (
        <ResumeSection
          title="Professional Summary"
          style={style}
          fontScale={fontScale}>
          <p
            className="text-left leading-[1.5] text-gray-700"
            style={{ fontSize: `${9.5 * fontScale}px` }}
          >
            {data.personal.summary}
          </p>
        </ResumeSection>
      )}

      {data.experiences.length > 0 && (
        <ResumeSection
          title="Work Experience"
          style={style}
          fontScale={fontScale}>
          <ExperienceList
            experiences={data.experiences}
            fontScale={fontScale}/>
        </ResumeSection>
      )}

      {data.education.length > 0 && (
        <ResumeSection title="Education" style={style} fontScale={fontScale}>
          <EducationList education={data.education} fontScale={fontScale} />
        </ResumeSection>
      )}

      {data.projects.length > 0 && (
        <ProjectsSection
          projects={data.projects}
          style={style}
          fontScale={fontScale} />
      )}
    </div>
  );
}
