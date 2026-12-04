import type { ResumeData, ResumeStyle } from "../../types/resume";
import ResumeDesign from "../resume/ResumeDesign";

type EditorPreviewProps = {
  data: ResumeData;
  selectedStyle: ResumeStyle;
};

export default function EditorPreview({
  data,
  selectedStyle,
}: EditorPreviewProps) {
  return (
    <div className="overflow-hidden rounded-sm border border-[#E9E4D9] bg-white shadow-sm">
      <div id="resume-print-area">
        <ResumeDesign {...data} style={selectedStyle} />
      </div>
    </div>
  );
}
