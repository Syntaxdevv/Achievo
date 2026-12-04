import type { ResumeData, ResumeStyle } from "../../types/resume";

import ClassicTemplate from "./templates/ClassicTemplate";
import ModernTemplate from "./templates/ModernTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
import ExecutiveTemplate from "./templates/ExecutiveTemplate";
import CreativeTemplate from "./templates/CreativeTemplate";
import EssentialTemplate from "./templates/EssentialTemplate";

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
  const templateProps = {
    data,
    paperWidth,
    paperHeight,
    fontScale,
  };

  switch (style) {
    case "classic":
      return <ClassicTemplate {...templateProps} />;

    case "modern":
      return <ModernTemplate {...templateProps} />;

    case "minimal":
      return <MinimalTemplate {...templateProps} />;

    case "executive":
      return <ExecutiveTemplate {...templateProps} />;

    case "creative":
      return <CreativeTemplate {...templateProps} />;

    case "essential":
      return <EssentialTemplate {...templateProps} />;

    default:
      return <ClassicTemplate {...templateProps} />;
  }
}
