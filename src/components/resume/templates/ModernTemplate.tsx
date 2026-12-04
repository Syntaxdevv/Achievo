import type { CSSProperties } from "react";
import type { ResumeData } from "../../../types/resume";
import MainSections from "../sections/MainSections";
import AdditionalSections from "../sections/AdditionalSections";
import ContactDetails from "../shared/ContactDetails";
import SkillsSection from "../shared/SkillsSection";

type ModernTemplateProps = {
  data: ResumeData;
  paperWidth?: number;
  paperHeight?: number;
  fontScale?: number;
};

export default function ModernTemplate({
  data,
  paperWidth,
  paperHeight,
  fontScale = 1,
}: ModernTemplateProps) {
  return (
    <div
      className="resume-page mx-auto min-h-[842px] w-full max-w-[595px] overflow-hidden bg-white font-sans text-[#273142] antialiased"
      style={
        {
          width: paperWidth ? `${paperWidth}px` : undefined,
          maxWidth: paperWidth ? "none" : undefined,
          minHeight: paperHeight ? `${paperHeight}px` : undefined,
          "--resume-font-scale": fontScale,
        } as CSSProperties
      }>
      <div
        className="grid grid-cols-[34%_1fr]"
        style={{ minHeight: paperHeight || 842 }} >
        <aside className="bg-[#17243A] px-4 py-7 text-white">
          <h1
            className="break-words font-bold leading-[1.2] tracking-[-0.5px] text-white"
            style={{ fontSize: `${20 * fontScale}px` }} >
            {data.personal.name || "Your Name"}
          </h1>

          {data.personal.title && (
            <p
              className="mt-1.5 font-medium leading-relaxed tracking-[0.2px] text-slate-300"
              style={{ fontSize: `${10 * fontScale}px` }}>
              {data.personal.title}
            </p>
          )}

          <div className="mt-6">
            <h2
              className="mb-2 border-b border-white/30 pb-2 font-bold uppercase tracking-[1.2px] text-white"
              style={{ fontSize: `${10 * fontScale}px` }}>
              Contact
            </h2>

            <ContactDetails
              personal={data.personal}
              style="modern"
              fontScale={fontScale}
            />
          </div>

          {(data.technicalSkills || data.softSkills || data.tools) && (
            <div className="mt-6">
              <h2
                className="mb-2 border-b border-white/30 pb-2 font-bold uppercase tracking-[1.2px] text-white"
                style={{ fontSize: `${10 * fontScale}px` }}>
                Skills
              </h2>

              <SkillsSection
                technicalSkills={data.technicalSkills}
                softSkills={data.softSkills}
                tools={data.tools}
                style="modern"
                fontScale={fontScale}
              />
            </div>
          )}
        </aside>

        <main className="min-w-0 px-5 py-7">
          {data.personal.photo && (
            <div className="mb-5 flex justify-end">
              <img
                src={data.personal.photo}
                alt="Profile"
                className="h-[78px] w-[78px] border border-[#E5E7EB] object-cover"
              />
            </div>
          )}

          <MainSections data={data} style="modern" fontScale={fontScale} />

          <AdditionalSections
            data={data}
            style="modern"
            fontScale={fontScale}
          />
        </main>
      </div>
    </div>
  );
}
