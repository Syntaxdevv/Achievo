import type { ResumeData } from "../../../types/resume";
import ResumeHeader from "../shared/ResumeHeader";
import MainSections from "../sections/MainSections";
import AdditionalSections from "../sections/AdditionalSections";
import SkillsSection from "../shared/SkillsSection";

type MinimalTemplateProps = {
  data: ResumeData;
  paperWidth?: number;
  paperHeight?: number;
  fontScale?: number;
};

export default function MinimalTemplate({
  data,
  paperWidth,
  paperHeight,
  fontScale = 1,
}: MinimalTemplateProps) {
  return (
    <div
      className="resume-page mx-auto min-h-[842px] w-full max-w-[595px] bg-white px-[38px] py-[34px] text-gray-800"
      style={{
        width: paperWidth ? `${paperWidth}px` : undefined,
        maxWidth: paperWidth ? "none" : undefined,
        minHeight: paperHeight ? `${paperHeight}px` : undefined,
      }}>
      <ResumeHeader
        personal={data.personal}
        style="minimal"
        fontScale={fontScale}/>

      <div className="mb-4 mt-3 h-px w-full bg-gray-300" />

      <MainSections data={data} style="minimal" fontScale={fontScale} />

      {(data.technicalSkills || data.softSkills || data.tools) && (
        <div className="mt-4">
          <SkillsSection
            technicalSkills={data.technicalSkills}
            softSkills={data.softSkills}
            tools={data.tools}
            style="minimal"
            fontScale={fontScale}/>
        </div>
      )}

      <AdditionalSections data={data} style="minimal" fontScale={fontScale} />
    </div>
  );
}
