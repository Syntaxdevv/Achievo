import type { ResumeData } from "../../../types/resume";
import ResumeHeader from "../shared/ResumeHeader";
import MainSections from "../sections/MainSections";
import AdditionalSections from "../sections/AdditionalSections";
import SkillsSection from "../shared/SkillsSection";

type ExecutiveTemplateProps = {
  data: ResumeData;
  paperWidth?: number;
  paperHeight?: number;
  fontScale?: number;
};

export default function ExecutiveTemplate({
  data,
  paperWidth,
  paperHeight,
  fontScale = 1,
}: ExecutiveTemplateProps) {
  return (
    <div
      className="resume-page mx-auto min-h-[842px] w-full max-w-[595px] bg-white px-[38px] py-[34px] text-gray-800"
      style={{
        width: paperWidth ? `${paperWidth}px` : undefined,
        maxWidth: paperWidth ? "none" : undefined,
        minHeight: paperHeight ? `${paperHeight}px` : undefined,
      }} >
      <div className="border-l-[3px] border-[#A58A65] pl-5">
        <ResumeHeader
          personal={data.personal}
          style="executive"
          fontScale={fontScale} />

        <div className="mb-4 mt-3 h-[2px] w-12 bg-[#A58A65]" />

        <MainSections data={data} style="executive" fontScale={fontScale} />

        {(data.technicalSkills || data.softSkills || data.tools) && (
          <div className="mt-4">
            <SkillsSection
              technicalSkills={data.technicalSkills}
              softSkills={data.softSkills}
              tools={data.tools}
              style="executive"
              fontScale={fontScale}/>
          </div>
        )}

        <AdditionalSections
          data={data}
          style="executive"
          fontScale={fontScale}
        />
      </div>
    </div>
  );
}
