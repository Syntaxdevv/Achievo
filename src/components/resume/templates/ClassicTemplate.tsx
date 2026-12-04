import type { ResumeData } from "../../../types/resume";
import ResumeHeader from "../shared/ResumeHeader";
import MainSections from "../sections/MainSections";
import AdditionalSections from "../sections/AdditionalSections";
import SkillsSection from "../shared/SkillsSection";

type ClassicTemplateProps = {
  data: ResumeData;
  paperWidth?: number;
  paperHeight?: number;
  fontScale?: number;
};

export default function ClassicTemplate({
  data,
  paperWidth,
  paperHeight,
  fontScale = 1,
}: ClassicTemplateProps) {
  return (
    <div
      className="resume-page mx-auto min-h-[842px] w-full max-w-[595px] bg-white px-[38px] py-[34px] text-gray-800"
      style={{
        width: paperWidth ? `${paperWidth}px` : undefined,
        maxWidth: paperWidth ? "none" : undefined,
        minHeight: paperHeight ? `${paperHeight}px` : undefined,
      }} >
      <ResumeHeader
        personal={data.personal}
        style="classic"
        fontScale={fontScale}
      />

      <div className="mb-4 mt-2 h-[2px] w-full bg-[#17243A]" />

      <MainSections data={data} style="classic" fontScale={fontScale} />

      {(data.technicalSkills || data.softSkills || data.tools) && (
        <div className="mt-4">
          <SkillsSection
            technicalSkills={data.technicalSkills}
            softSkills={data.softSkills}
            tools={data.tools}
            style="classic"
            fontScale={fontScale}
          />
        </div>
      )}

      <AdditionalSections data={data} style="classic" fontScale={fontScale} />
    </div>
  );
}
