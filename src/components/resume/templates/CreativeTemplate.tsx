import type { ResumeData } from "../../../types/resume";
import MainSections from "../sections/MainSections";
import AdditionalSections from "../sections/AdditionalSections";
import ContactDetails from "../shared/ContactDetails";
import SkillsSection from "../shared/SkillsSection";

type CreativeTemplateProps = {
  data: ResumeData;
  paperWidth?: number;
  paperHeight?: number;
  fontScale?: number;
};

export default function CreativeTemplate({
  data,
  paperWidth,
  paperHeight,
  fontScale = 1,
}: CreativeTemplateProps) {
  return (
    <div
      className="resume-page mx-auto min-h-[842px] w-full max-w-[595px] bg-white px-[38px] py-[34px] text-gray-800"
      style={{
        width: paperWidth ? `${paperWidth}px` : undefined,
        maxWidth: paperWidth ? "none" : undefined,
        minHeight: paperHeight ? `${paperHeight}px` : undefined,
      }}>
      <header className="border-t-[5px] border-[#A58A65] bg-[#F7F4EF] px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h1
              className="break-words font-editorial leading-tight text-[#17243A]"
              style={{ fontSize: `${20 * fontScale}px` }}>
              {data.personal.name || "Your Name"}
            </h1>

            {data.personal.title && (
              <p
                className="mt-1.5 font-semibold uppercase tracking-[1.5px] text-[#A58A65]"
                style={{ fontSize: `${9.5 * fontScale}px` }}>
                {data.personal.title}
              </p>
            )}

            <div className="mt-3">
              <ContactDetails
                personal={data.personal}
                style="creative"
                fontScale={fontScale}
              />
            </div>
          </div>

          {data.personal.photo && (
            <img
              src={data.personal.photo}
              alt="Profile"
              className="h-[78px] w-[78px] shrink-0 border border-[#E9E4D9] object-cover"
            />
          )}
        </div>
      </header>

      <div className="px-1 pt-5">
        <MainSections data={data} style="creative" fontScale={fontScale} />

        {(data.technicalSkills || data.softSkills || data.tools) && (
          <div className="mt-4">
            <SkillsSection
              technicalSkills={data.technicalSkills}
              softSkills={data.softSkills}
              tools={data.tools}
              style="creative"
              fontScale={fontScale}/>
          </div>
        )}

        <AdditionalSections
          data={data}
          style="creative"
          fontScale={fontScale} />
      </div>
    </div>
  );
}
