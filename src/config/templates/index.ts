import type { ResumeStyle } from "../../types/resume";
import type { TemplateConfig } from "../../types/template";
import classic from "./classic.json";
import modern from "./modern.json";
import minimal from "./minimal.json";
import executive from "./executive.json";
import creative from "./creative.json";
import essential from "./essential.json";
import nordic from "./nordic.json";
import compact from "./compact.json";
import academic from "./academic.json";
import tech from "./tech.json";
import portfolio from "./portfolio.json";
import elegant from "./elegant.json";

// New templates
import swiss from "./swiss.json";
import corporate from "./corporate.json";
import monochrome from "./monochrome.json";
import graduate from "./graduate.json";
import meridian from "./meridian.json";
import asymmetric from "./asymmetric.json";

export const templateConfigs: Record<ResumeStyle, TemplateConfig> = {
  classic: classic as TemplateConfig,
  modern: modern as TemplateConfig,
  minimal: minimal as TemplateConfig,
  executive: executive as TemplateConfig,
  creative: creative as TemplateConfig,
  essential: essential as TemplateConfig,
  nordic: nordic as TemplateConfig,
  compact: compact as TemplateConfig,
  academic: academic as TemplateConfig,
  tech: tech as TemplateConfig,
  portfolio: portfolio as TemplateConfig,
  elegant: elegant as TemplateConfig,
  swiss: swiss as TemplateConfig,
  corporate: corporate as TemplateConfig,
  monochrome: monochrome as TemplateConfig,
  graduate: graduate as TemplateConfig,
  meridian: meridian as TemplateConfig,
  asymmetric: asymmetric as TemplateConfig,
};
