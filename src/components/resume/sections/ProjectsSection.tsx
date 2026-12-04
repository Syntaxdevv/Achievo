import type { ResumeProject, ResumeStyle } from "../../../types/resume";
import ResumeSection from "../shared/ResumeSection";

type ProjectsSectionProps = {
  projects: ResumeProject[];
  style: ResumeStyle;
  fontScale?: number;
};

export default function ProjectsSection({
  projects,
  style,
  fontScale = 1,
}: ProjectsSectionProps) {
  if (projects.length === 0) return null;

  return (
    <ResumeSection title="Projects" style={style} fontScale={fontScale}>
      <div className="space-y-3 text-left">
        {projects.map((project, index) => (
          <div key={`${project.name}-${index}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3
                className="font-semibold leading-[1.4] tracking-[-0.1px] text-[#273142]"
                style={{ fontSize: `${10.5 * fontScale}px` }}
              >
                {project.name || "Project Name"}
              </h3>

              {project.role && (
                <span
                  className="font-medium italic leading-[1.5] text-[#64748B]"
                  style={{ fontSize: `${9.5 * fontScale}px` }}>
                  {project.role}
                </span>
              )}
            </div>

            {project.description && (
              <p
                className="mt-1.5 leading-[1.5] text-[#4B5563]"
                style={{ fontSize: `${9.5 * fontScale}px` }}>
                {project.description}
              </p>
            )}

            {project.technologies && (
              <p
                className="mt-1 leading-[1.5] text-[#64748B]"
                style={{ fontSize: `${9 * fontScale}px` }}
              >
                <span className="font-semibold text-[#3B4658]">
                  Technologies:
                </span>{" "}
                {project.technologies}
              </p>
            )}

            {project.url && (
              <p
                className="mt-1 break-all leading-[1.5] text-[#64748B]"
                style={{ fontSize: `${8.5 * fontScale}px` }}>
                {project.url}
              </p>
            )}
          </div>
        ))}
      </div>
    </ResumeSection>
  );
}
