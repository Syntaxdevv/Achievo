import type { ReactNode } from "react";
import type { ResumeStyle } from "../../../types/resume";
import SectionTitle from "./SectionTitle";

interface ResumeSectionProps {
  title: string;
  style: ResumeStyle;
  children: ReactNode;
  fontScale?: number;
}

export default function ResumeSection({
  title,
  style,
  children,
  fontScale = 1,
}: ResumeSectionProps) {
  return (
    <section className="mb-3 !text-left">
      <SectionTitle style={style} fontScale={fontScale}>
        {title}
      </SectionTitle>
      {children}
    </section>
  );
}
