
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import html2pdf from "html2pdf.js";
import {
  ArrowLeft,
  Download,
  Eye,
  ChevronDown,
  Check,
} from "lucide-react";

import { exportWord } from "../utils/exportWord";
import { templateStyles } from "../types/emptyResume";
import { useResumeEditor } from "../hooks/useResumeEditor";
import ResumeDesign from "../components/resume/ResumeDesign";
import { paperSizes } from "../data/paperSizes";

import PaperSizeSelector from "../components/editor/PaperSizeSelector";
import ExportCaptcha from "../components/editor/ExportCaptcha";

import PersonalInformation from "../components/editor/sections/PersonalInformation";
import ProfessionalSummary from "../components/editor/sections/ProfessionalSummary";
import WorkExperience from "../components/editor/sections/WorkExperience";
import Education from "../components/editor/sections/Education";
import Skills from "../components/editor/sections/Skills";
import Projects from "../components/editor/sections/Projects";
import Certifications from "../components/editor/sections/Certifications";
import Achievements from "../components/editor/sections/Achievements";
import Languages from "../components/editor/sections/Languages";
import VolunteerExperience from "../components/editor/sections/VolunteerExperience";
import CharacterReferences from "../components/editor/sections/CharacterReferences";

type PendingExport = "pdf" | "word" | null;

const fontSizeOptions = [
  { label: "Small", value: 1 },
  { label: "Medium", value: 1.1 },
  { label: "Large", value: 1.2 },
  { label: "Extra Large", value: 1.3 },
];

export default function Editor() {
  const navigate = useNavigate();
  const { id } = useParams();

  const selectedStyle = templateStyles[Number(id)] ?? "classic";

  const {
    data,
    setData,
    updatePersonal,
    updateEntry,
    addEntry,
    removeEntry,
    completion,
  } = useResumeEditor();

  const [showPreview, setShowPreview] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [isExportingWord, setIsExportingWord] = useState(false);

  const [selectedPaperId, setSelectedPaperId] = useState("a4");
  const [fontScale, setFontScale] = useState(1);
  const [previewScale, setPreviewScale] = useState(1);

  const [pendingExport, setPendingExport] =
    useState<PendingExport>(null);

  const [isFontDropdownOpen, setIsFontDropdownOpen] =
    useState(false);

  const previewContainerRef = useRef<HTMLDivElement>(null);

  const selectedPaper =
    paperSizes.find((paper) => paper.id === selectedPaperId) ??
    paperSizes[0];

  // Responsive preview scaling
  useEffect(() => {
    const container = previewContainerRef.current;

    if (!container) return;

    const updateScale = () => {
      const availableWidth = Math.max(
        0,
        container.clientWidth - 32,
      );

      const scale = Math.min(
        1,
        Math.max(
          0.1,
          availableWidth / selectedPaper.width,
        ),
      );

      setPreviewScale(scale);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(container);

    return () => observer.disconnect();
  }, [selectedPaper.width]);

  const updateSkills = (
    field: "technicalSkills" | "softSkills" | "tools",
    value: string,
  ) => {
    setData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Export requests
  const requestExportPDF = () => {
    if (isExporting || isExportingWord) return;

    setPendingExport("pdf");
  };

  const requestExportWord = () => {
    if (isExporting || isExportingWord) return;

    setPendingExport("word");
  };

  const handleCaptchaVerified = async () => {
    const exportType = pendingExport;

    setPendingExport(null);

    if (exportType === "pdf") {
      await exportPDF();
    }

    if (exportType === "word") {
      await handleExportWord();
    }
  };

  // PDF export
  const exportPDF = async () => {
    const element = document.getElementById(
      "resume-print-area",
    );

    if (!element || isExporting) return;

    setIsExporting(true);

    const safeName =
      data.personal.name
        .trim()
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase() || "achievo";

    const exportContainer = document.createElement("div");

    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const exportElement = element.cloneNode(
        true,
      ) as HTMLElement;

      exportContainer.style.position = "fixed";
      exportContainer.style.left = "-10000px";
      exportContainer.style.top = "0";
      exportContainer.style.width = `${selectedPaper.width}px`;
      exportContainer.style.background = "#ffffff";
      exportContainer.style.zIndex = "-1";
      exportContainer.style.pointerEvents = "none";

      exportElement.style.width = `${selectedPaper.width}px`;
      exportElement.style.minWidth = `${selectedPaper.width}px`;
      exportElement.style.maxWidth = "none";
      exportElement.style.height = "auto";
      exportElement.style.minHeight = `${selectedPaper.height}px`;
      exportElement.style.transform = "none";
      exportElement.style.transformOrigin = "top left";
      exportElement.style.margin = "0";
      exportElement.style.boxSizing = "border-box";
      exportElement.style.background = "#ffffff";
      exportElement.style.boxShadow = "none";

      exportContainer.appendChild(exportElement);
      document.body.appendChild(exportContainer);

      const images = Array.from(
        exportElement.querySelectorAll("img"),
      );

      await Promise.all(
        images.map(async (image) => {
          if (image.complete) return;

          await new Promise<void>((resolve) => {
            image.onload = () => resolve();
            image.onerror = () => resolve();
          });
        }),
      );

      const options = {
        margin: 0,

        filename: `${safeName}-resume.pdf`,

        image: {
          type: "png" as const,
          quality: 1,
        },

        html2canvas: {
          scale: 3,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
          scrollX: 0,
          scrollY: 0,

          onclone: (clonedDocument: Document) => {
            const clonedResume =
              clonedDocument.getElementById(
                "resume-print-area",
              );

            if (!clonedResume) return;

            const nodes = [
              clonedResume,
              ...Array.from(
                clonedResume.querySelectorAll<HTMLElement>("*"),
              ),
            ];

            nodes.forEach((node) => {
              const computed =
                clonedDocument.defaultView?.getComputedStyle(
                  node,
                );

              if (!computed) return;

              const properties = [
                "color",
                "background-color",
                "border-top-color",
                "border-right-color",
                "border-bottom-color",
                "border-left-color",
                "outline-color",
                "text-decoration-color",
                "column-rule-color",
                "fill",
                "stroke",
              ];

              properties.forEach((property) => {
                const value =
                  computed.getPropertyValue(property);

                if (!value.includes("oklch")) return;

                const fallbackColors: Record<string, string> = {
                  color: "#252923",
                  "background-color": "transparent",
                  "border-top-color": "#E9E4D9",
                  "border-right-color": "#E9E4D9",
                  "border-bottom-color": "#E9E4D9",
                  "border-left-color": "#E9E4D9",
                  "outline-color": "transparent",
                  "text-decoration-color": "#252923",
                  "column-rule-color": "#E9E4D9",
                  fill: "#252923",
                  stroke: "#252923",
                };

                node.style.setProperty(
                  property,
                  fallbackColors[property] ?? "transparent",
                );
              });
            });
          },
        },

        jsPDF: {
          unit: "mm" as const,
          format: selectedPaper.pdfFormat,
          orientation: "portrait" as const,
          compress: true,
        },

        pagebreak: {
          mode: ["css", "legacy"],
        },
      };

      await html2pdf()
        .set(options)
        .from(exportElement)
        .save();
    } catch (error) {
      console.error("PDF export failed:", error);

      window.alert(
        "Unable to export your resume. Please try again.",
      );
    } finally {
      exportContainer.remove();
      setIsExporting(false);
    }
  };

  // Word export
  const handleExportWord = async () => {
    if (isExportingWord) return;

    setIsExportingWord(true);

    try {
      await exportWord(data, selectedPaper);
    } catch (error) {
      console.error("Word export failed:", error);

      window.alert(
        "Unable to export your resume as Word. Please try again.",
      );
    } finally {
      setIsExportingWord(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#252923]">
      {pendingExport && (
        <ExportCaptcha
          onVerified={handleCaptchaVerified}
          onCancel={() => setPendingExport(null)}
        />
      )}

      {/* Header */}
      <header className="editor-no-print sticky top-0 z-30 border-b border-[#E9E4D9] bg-white">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="text-[#737B85] transition hover:text-[#B42335]"
              aria-label="Go back"
            >
              <ArrowLeft size={20} />
            </button>

            <p className="text-lg font-bold tracking-tight text-[#17243A]">
              achievo<span className="text-[#B42335]">.</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="inline-flex items-center gap-2 border border-[#E5E1DA] px-3 py-2 text-xs font-semibold text-[#263B55] hover:bg-white lg:hidden"
            >
              <Eye size={15} />
              {showPreview ? "Hide Preview" : "Show Preview"}
            </button>

            <button
              type="button"
              onClick={requestExportWord}
              disabled={isExporting || isExportingWord}
              className="inline-flex items-center gap-2 border border-[#E9E4D9] bg-white px-3 py-2.5 text-xs font-semibold text-[#263B55] transition hover:bg-[#F7F4EF] disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            >
              <Download size={15} />
              {isExportingWord ? "Generating..." : "Word"}
            </button>

            <button
              type="button"
              onClick={requestExportPDF}
              disabled={isExporting || isExportingWord}
              className="inline-flex items-center gap-2 bg-[#B42335] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#941C2C] disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            >
              <Download size={15} />
              {isExporting ? "Generating..." : "PDF"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-6 px-3 py-5 sm:gap-8 sm:px-5 sm:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(450px,0.95fr)] lg:px-8">

        {/* Editor Form */}
        <div className="editor-no-print min-w-0">
          <div className="mb-7">
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#17243A] sm:text-3xl">
              Build your professional resume.
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#737B85]">
              Add your information below. Your resume preview updates as you
              work. You can leave optional sections blank.
            </p>
          </div>

          {/* Completion */}
          <div className="mb-7 border border-[#E9E4D9] bg-white p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#17243A]">
                  Resume completion
                </p>

                <p className="mt-1 text-[11px] text-[#858B91]">
                  Complete the essential sections first.
                </p>
              </div>

              <p className="text-lg font-bold text-[#B42335]">
                {completion}%
              </p>
            </div>

            <div className="mt-3 h-1.5 bg-[#F0EDE7]">
              <div
                className="h-full bg-[#B42335] transition-all"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>

          {/* Paper and font settings */}
          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PaperSizeSelector
              value={selectedPaperId}
              onChange={setSelectedPaperId}
            />

            <div className="relative">
              <label className="mb-2 block text-xs font-bold text-[#17243A]">
                Resume Font Size
              </label>

              <button
                type="button"
                onClick={() =>
                  setIsFontDropdownOpen((previous) => !previous)
                }
                aria-expanded={isFontDropdownOpen}
                className="flex w-full items-center justify-between border border-[#E9E4D9] bg-white px-3 py-3 text-sm text-[#263B55] transition hover:border-[#B42335] focus:border-[#B42335] focus:outline-none"
              >
                <span>
                  {fontSizeOptions.find(
                    (option) => option.value === fontScale,
                  )?.label ?? "Small"}
                </span>

                <ChevronDown
                  size={17}
                  className={`text-[#737B85] transition-transform duration-200 ${
                    isFontDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isFontDropdownOpen && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 border border-[#E9E4D9] bg-white p-1 shadow-lg">
                  {fontSizeOptions.map((option) => {
                    const isSelected =
                      fontScale === option.value;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setFontScale(option.value);
                          setIsFontDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3 py-3 text-left transition ${
                          isSelected
                            ? "bg-[#F7F4EF] text-[#B42335]"
                            : "text-[#263B55] hover:bg-[#F7F4EF]"
                        }`}
                      >
                        <span className="text-sm font-semibold">
                          {option.label}
                        </span>

                        {isSelected && (
                          <Check
                            size={17}
                            className="text-[#B42335]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <p className="mt-1.5 text-[10px] text-[#858B91]">
                Adjust the text size of your resume.
              </p>
            </div>
          </div>

          {/* Resume sections */}
          <PersonalInformation
            personal={data.personal}
            updatePersonal={updatePersonal}
          />

          <ProfessionalSummary
            summary={data.personal.summary}
            updatePersonal={updatePersonal}
          />

          <WorkExperience
            experiences={data.experiences}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          <Education
            education={data.education}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          <Skills
            technicalSkills={data.technicalSkills}
            softSkills={data.softSkills}
            tools={data.tools}
            updateSkills={updateSkills}
          />

          <Projects
            projects={data.projects}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          <Certifications
            certifications={data.certifications}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          <Achievements
            achievements={data.achievements}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          <Languages
            languages={data.languages}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          <VolunteerExperience
            volunteer={data.volunteer}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          <CharacterReferences
            references={data.references}
            updateEntry={updateEntry}
            addEntry={addEntry}
            removeEntry={removeEntry}
          />

          {/* Bottom actions */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E4D9] pt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 border border-[#D9D4CB] px-4 py-3 text-xs font-semibold text-[#263B55] hover:bg-white"
            >
              <ArrowLeft size={15} />
              Back to Templates
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={requestExportWord}
                disabled={isExporting || isExportingWord}
                className="inline-flex items-center gap-2 border border-[#E9E4D9] bg-white px-4 py-3 text-xs font-semibold text-[#263B55] hover:bg-[#F7F4EF] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Download size={15} />
                {isExportingWord
                  ? "Generating Word..."
                  : "Download Word"}
              </button>

              <button
                type="button"
                onClick={requestExportPDF}
                disabled={isExporting || isExportingWord}
                className="inline-flex items-center gap-2 bg-[#B42335] px-5 py-3 text-xs font-semibold text-white hover:bg-[#941C2C] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Download size={15} />
                {isExporting
                  ? "Generating..."
                  : "Download Resume PDF"}
              </button>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <aside
          className={`min-w-0 ${
            showPreview ? "block" : "hidden"
          } lg:sticky lg:top-[90px] lg:block lg:self-start`}
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#17243A]">
                Live Preview
              </p>

              <p className="mt-1 text-[11px] text-[#858B91]">
                Selected template · {selectedStyle}
              </p>
            </div>

            <div className="editor-no-print flex items-center gap-3">
              <button
                type="button"
                onClick={requestExportWord}
                disabled={isExporting || isExportingWord}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#263B55] hover:text-[#941C2C] disabled:opacity-60"
              >
                <Download size={14} />
                Word
              </button>

              <button
                type="button"
                onClick={requestExportPDF}
                disabled={isExporting || isExportingWord}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#B42335] hover:text-[#941C2C] disabled:opacity-60"
              >
                <Download size={14} />
                PDF
              </button>
            </div>
          </div>

          {/* Preview canvas */}
          <div
            ref={previewContainerRef}
            className="w-full overflow-x-auto overflow-y-hidden rounded-sm border border-[#E9E4D9] bg-[#F3F1ED] p-2 pb-6 sm:p-4"
          >
            <div
              className="mx-auto"
              style={{
                width: `${selectedPaper.width * previewScale}px`,
                height: `${selectedPaper.height * previewScale}px`,
                flexShrink: 0,
              }}
            >
              <div
                className="bg-white shadow-sm"
                style={{
                  width: `${selectedPaper.width}px`,
                  minHeight: `${selectedPaper.height}px`,
                  transform: `scale(${previewScale})`,
                  transformOrigin: "top left",
                }}
              >
                <ResumeDesign
                  {...data}
                  style={selectedStyle}
                  paperWidth={selectedPaper.width}
                  paperHeight={selectedPaper.height}
                  fontScale={fontScale}
                />
              </div>
            </div>
          </div>

          <p className="editor-no-print mt-2 text-center text-[10px] text-[#858B91]">
            Paper size: {selectedPaper.name}. Download your resume as PDF or
            Word.
          </p>
        </aside>
      </main>
    </div>
  );
}
