
import type { ResumeData, ResumeStyle } from "../../types/resume";

import ResumeRenderer from "./renderer/ResumeRenderer";

type ResumeDesignProps = ResumeData & {
  style: ResumeStyle;
  paperWidth?: number;
  paperHeight?: number;
  fontScale?: number;
};

export default function ResumeDesign({
  style,
  paperWidth,
  paperHeight,
  fontScale = 1,
  ...data
}: ResumeDesignProps) {
  return (
    <ResumeRenderer
      {...data}
      style={style}
      paperWidth={paperWidth}
      paperHeight={paperHeight}
      fontScale={fontScale}
    />
  );
}
