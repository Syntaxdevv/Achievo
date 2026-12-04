import type { ReactNode } from "react";
import type { ResumeStyle } from "../../../types/resume";

const sectionHeadingStyles: Record<ResumeStyle, string> = {
  classic: "border-b border-[#263B55] text-[#17243A]",
  modern: "border-b border-slate-300 text-[#17243A]",
  minimal: "border-b border-gray-200 text-gray-900",
  executive: "border-b-2 border-[#A58A5F] text-[#17243A]",
  creative: "border-b border-[#A58A5F] text-[#263B55]",
  essential: "border-b border-gray-300 text-gray-900",
};

interface SectionTitleProps {
  children: ReactNode;
  style: ResumeStyle;
  fontScale?: number;
}

export default function SectionTitle({
  children,
  style,
  fontScale = 1,
}: SectionTitleProps) {
  return (
    <h3
      className={`mb-3 !text-left border-b pb-2 font-bold uppercase tracking-[1.35px] ${sectionHeadingStyles[style]}`}
      style={{ fontSize: `${10 * fontScale}px` }}>
      {children}
    </h3>
  );
}
