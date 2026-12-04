export type PaperSize = {
  id: string;
  name: string;
  width: number;
  height: number;
  pdfFormat: string | [number, number];
};

export const paperSizes: PaperSize[] = [
  {
    id: "a4",
    name: "A4",
    width: 794,
    height: 1123,
    pdfFormat: "a4",
  },
  {
    id: "letter",
    name: "Letter",
    width: 816,
    height: 1056,
    pdfFormat: "letter",
  },
  {
    id: "legal",
    name: "Legal",
    width: 816,
    height: 1344,
    pdfFormat: "legal",
  },
  {
    id: "a3",
    name: "A3",
    width: 1123,
    height: 1587,
    pdfFormat: "a3",
  },
  {
    id: "a5",
    name: "A5",
    width: 559,
    height: 794,
    pdfFormat: "a5",
  },
];
