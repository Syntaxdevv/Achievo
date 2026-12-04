import type { ResumeData, ResumeStyle } from "../../../types/resume";
import ResumeSection from "../shared/ResumeSection";
import CertificationsSection from "./CertificationsSection";
import AchievementsSection from "./AchievementsSection";
import LanguagesSection from "./LanguagesSection";
import VolunteerSection from "./VolunteerSection";
import ReferencesSection from "./ReferencesSection";

type AdditionalSectionsProps = {
  data: ResumeData;
  style: ResumeStyle;
  fontScale?: number;
};

export default function AdditionalSections({
  data,
  style,
  fontScale = 1,
}: AdditionalSectionsProps) {
  return (
    <div className="mt-4 space-y-4 text-left">
      {data.certifications.length > 0 && (
        <ResumeSection
          title="Certifications & Licenses"
          style={style}
          fontScale={fontScale} >
          <CertificationsSection
            certifications={data.certifications}
            fontScale={fontScale} />
        </ResumeSection>
      )}

      {data.achievements.length > 0 && (
        <ResumeSection
          title="Achievements & Awards"
          style={style}
          fontScale={fontScale}>
          <AchievementsSection
            achievements={data.achievements}
            fontScale={fontScale}/>
        </ResumeSection>
      )}

      {data.languages.length > 0 && (
        <ResumeSection
          title="Languages"
          style={style}
          fontScale={fontScale} >
          <LanguagesSection
            languages={data.languages}
            fontScale={fontScale}/>
        </ResumeSection>
      )}

      {data.volunteer.length > 0 && (
        <ResumeSection
          title="Volunteer Experience"
          style={style}
          fontScale={fontScale} >
          <VolunteerSection
            volunteer={data.volunteer}
            fontScale={fontScale}/>
        </ResumeSection>
      )}

      {data.references.length > 0 && (
        <ResumeSection
          title="References"
          style={style}
          fontScale={fontScale}>
          <ReferencesSection
            references={data.references}
            fontScale={fontScale} />
        </ResumeSection>
      )}
    </div>
  );
}
