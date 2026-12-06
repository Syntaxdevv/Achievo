import type { CSSProperties, ReactNode } from "react";
import type { ResumeData, ResumeStyle } from "../../../types/resume";
import type { ResumeSectionKey } from "../../../types/template";

import { templateConfigs } from "../../../config/templates";
import ResumeSectionRenderer from "./ResumeSectionRenderer";

type Props = ResumeData & {
  style: ResumeStyle;
  paperWidth?: number;
  paperHeight?: number;
  fontScale?: number;
};

const sidebarPositions: Partial<Record<ResumeStyle, "left" | "right">> = {
  corporate: "left",
  graduate: "left",
  meridian: "left",
  asymmetric: "left",
};

function isDark(hex: string) {
  const value = hex.replace("#", "");

  if (!/^[0-9a-f]{6}$/i.test(value)) {
    return false;
  }

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5;
}

export default function ResumeRenderer({
  style,
  paperWidth,
  paperHeight,
  fontScale = 1,
  ...data
}: Props) {
  const config = templateConfigs[style];
  const twoColumn = config.layout === "two-column";
  const sidebarPosition = sidebarPositions[style] ?? "left";
  const darkSidebar = isDark(config.colors.sidebar);
  const sidebarText = darkSidebar ? "#FFFFFF" : config.colors.text;
  const sidebarAccent = darkSidebar ? "#CBD5E1" : config.colors.accent;
  const sidebarSections = config.sections.sidebar;
  const mainSections = config.sections.main;
  const headerStyle = config.headerStyle ?? "classic";
  const pageStyle: CSSProperties = {
    width: paperWidth ? `${paperWidth}px` : "100%",
    maxWidth: paperWidth ? "none" : "595px",
    minHeight: `${paperHeight || 842}px`,
    backgroundColor: config.colors.background,
    color: config.colors.text,
    fontFamily: config.typography.fontFamily,
    boxSizing: "border-box",
  };

  const headingSize = config.typography.nameSize * fontScale;

  const Header = ({ sidebar = false }: { sidebar?: boolean }) => {
    const color = sidebar ? sidebarText : config.colors.text;

    const subtitle = sidebar ? sidebarAccent : config.colors.accent;

    const centered = headerStyle === "centered";
    const editorial = headerStyle === "editorial";
    const split = headerStyle === "split";

    return (
      <header
        className={`relative mb-6 ${centered ? "text-center" : "text-left"}`}
        style={{
          borderBottom:
            editorial || split
              ? `2px solid ${config.colors.accent}`
              : undefined,
          paddingBottom: editorial || split ? "16px" : undefined,
        }}
      >
        {data.personal.photo && (
          <img
            src={data.personal.photo}
            alt="Profile"
            className={`mb-3 h-20 w-20 object-cover ${
              centered ? "mx-auto rounded-full" : "rounded-sm"
            }`}
          />
        )}

        <h1
          className={`break-words font-bold leading-tight ${
            editorial ? "uppercase tracking-[0.08em]" : ""
          }`}
          style={{
            color,
            fontSize: `${headingSize}px`,
          }}
        >
          {data.personal.name || "Your Name"}
        </h1>

        {data.personal.title && (
          <p
            className="mt-2 font-medium"
            style={{
              color: subtitle,
              fontSize: `${config.typography.bodySize * fontScale}px`,
            }}
          >
            {data.personal.title}
          </p>
        )}
      </header>
    );
  };

  const renderSections = (
    sections: ResumeSectionKey[],
    sidebar = false,
  ): ReactNode[] => {
    return sections.map((section) => (
      <ResumeSectionRenderer
        key={`${sidebar ? "sidebar" : "main"}-${section}`}
        section={section}
        data={data}
        style={style}
        config={config}
        sidebar={sidebar}
        fontScale={fontScale}
      />
    ));
  };

  const Sidebar = () => (
    <aside
      className="min-w-0"
      style={{
        backgroundColor: config.colors.sidebar,
        color: sidebarText,
        padding: style === "compact" ? "20px 14px" : "30px 20px",
        minHeight: "100%",
        boxSizing: "border-box",
      }}
    >
      {headerStyle === "sidebar" && <Header sidebar />}

      {renderSections(sidebarSections, true)}
    </aside>
  );

  const Main = () => (
    <main
      className="min-w-0"
      style={{
        padding: style === "compact" ? "20px 18px" : "32px 28px",
        boxSizing: "border-box",
      }}
    >
      {headerStyle !== "sidebar" && <Header />}

      {renderSections(mainSections)}
    </main>
  );

  return (
    <div
      id="resume-print-area"
      className="resume-page mx-auto overflow-hidden antialiased"
      style={pageStyle}
    >
      {twoColumn ? (
        <div
          className="grid min-h-full"
          style={{
            gridTemplateColumns:
              sidebarPosition === "left"
                ? `${config.columns.sidebar}fr ${config.columns.main}fr`
                : `${config.columns.main}fr ${config.columns.sidebar}fr`,
            minHeight: `${paperHeight || 842}px`,
          }}
        >
          {sidebarPosition === "left" ? (
            <>
              <Sidebar />
              <Main />
            </>
          ) : (
            <>
              <Main />
              <Sidebar />
            </>
          )}
        </div>
      ) : (
        <main
          className="min-w-0"
          style={{
            padding: style === "compact" ? "20px" : "32px",
            boxSizing: "border-box",
          }}
        >
          <Header />
          {renderSections(mainSections)}
        </main>
      )}
    </div>
  );
}
