import { useState } from "react";
import html2pdf from "html2pdf.js";

export function useResumePDF() {
  const [isExporting, setIsExporting] = useState(false);

  const exportPDF = async (fullName: string) => {
    const element = document.getElementById("resume-print-area");

    if (!element) return;

    setIsExporting(true);

    try {
      const filename =
        `${fullName || "resume"}-resume`
          .trim()
          .replace(/[^a-z0-9]+/gi, "-")
          .replace(/^-|-$/g, "")
          .toLowerCase() + ".pdf";

      await html2pdf()
        .set({
          margin: [8, 8, 8, 8],
          filename,
          image: {
            type: "jpeg",
            quality: 0.98,
          },
          html2canvas: {
            scale: 2,
            useCORS: true,
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait",
          },
        })
        .from(element)
        .save();
    } finally {
      setIsExporting(false);
    }
  };

  return {
    isExporting,
    exportPDF,
  };
}
