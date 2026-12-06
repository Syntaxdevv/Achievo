
import type { ReactNode } from "react";
import type { ResumeStyle } from "../../../types/resume";

const sectionHeadingStyles: Record<ResumeStyle, string> = {
  classic: "border-b border-[#263B55] text-[#17243A]",
  modern: "border-b border-slate-300 text-[#17243A]",
  minimal: "border-b border-gray-200 text-gray-900",
  executive: "border-b-2 border-[#A58A5F] text-[#17243A]",
  creative: "border-b border-[#A58A5F] text-[#263B55]",
  essential: "border-b border-gray-300 text-gray-900",

  nordic: "border-b border-[#82918A] text-[#52635B]",
  compact: "border-b border-[#526D82] text-[#344B5E]",
  academic: "border-b-2 border-[#344B63] text-[#344B63]",
  tech: "border-b border-[#16A085] text-[#13856F]",
  portfolio: "border-b border-[#B76E4B] text-[#A45F40]",
  elegant: "border-b border-[#873C50] text-[#873C50]",

  swiss: "border-b-2 border-[#D62828] text-[#222222]",
  corporate: "border-b-2 border-[#172B4D] text-[#172B4D]",
  monochrome: "border-b border-black text-black",
  graduate: "border-b-2 border-[#315C8A] text-[#315C8A]",
  meridian: "border-b border-[#82988A] text-[#526B5B]",
  asymmetric: "border-b-2 border-[#7656A6] text-[#62458F]",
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
      style={{
        fontSize: `${10 * fontScale}px`,
      }}
    >
      {children}
    </h3>
  );
}
