import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  Paragraph,
  TextRun,
} from "docx";

import type { ResumeData } from "../types/resume";
import type { PaperSize } from "../data/paperSizes";

const NAVY = "17243A";
const BURGUNDY = "A92338";
const MUTED = "737B85";
const BORDER = "E9E4D9";

function clean(value?: string): string {
  return (value ?? "").trim();
}

async function getPhotoBytes(photo?: string): Promise<Uint8Array | undefined> {
  if (!photo) return undefined;

  try {
    const response = await fetch(photo);

    if (!response.ok) return undefined;

    const blob = await response.blob();

    if (!blob.type.startsWith("image/")) return undefined;

    const image = new Image();
    const imageUrl = URL.createObjectURL(blob);

    try {
      image.src = imageUrl;
      await image.decode();

      const canvas = window.document.createElement("canvas");

      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext("2d");

      if (!context) return undefined;

      context.drawImage(image, 0, 0);

      const pngBlob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, "image/png");
      });

      if (!pngBlob) return undefined;

      return new Uint8Array(await pngBlob.arrayBuffer());
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  } catch {
    return undefined;
  }
}

function addText(
  value?: string,
  options?: {
    bold?: boolean;
    color?: string;
    size?: number;
    italic?: boolean;
  },
): TextRun[] {
  const text = clean(value);

  if (!text) return [];

  return [
    new TextRun({
      text,
      bold: options?.bold,
      color: options?.color ?? NAVY,
      size: options?.size ?? 20,
      italics: options?.italic,
      font: "Arial",
    }),
  ];
}

function addParagraph(
  value?: string,
  options?: {
    bold?: boolean;
    color?: string;
    size?: number;
    italic?: boolean;
    spacing?: number;
    alignment?: (typeof AlignmentType)[keyof typeof AlignmentType];
  },
): Paragraph[] {
  const text = clean(value);

  if (!text) return [];

  return [
    new Paragraph({
      alignment: options?.alignment,
      children: addText(text, options),
      spacing: {
        after: options?.spacing ?? 100,
      },
    }),
  ];
}

function addSectionHeading(title: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: {
      before: 240,
      after: 100,
    },
    border: {
      bottom: {
        color: BORDER,
        style: BorderStyle.SINGLE,
        size: 4,
        space: 5,
      },
    },
    children: [
      new TextRun({
        text: title.toUpperCase(),
        bold: true,
        color: BURGUNDY,
        size: 20,
        font: "Arial",
      }),
    ],
  });
}

function addBullet(value?: string): Paragraph[] {
  const text = clean(value);

  if (!text) return [];

  return [
    new Paragraph({
      bullet: {
        level: 0,
      },
      spacing: {
        after: 60,
      },
      children: [
        new TextRun({
          text,
          size: 19,
          color: NAVY,
          font: "Arial",
        }),
      ],
    }),
  ];
}

function addLabelValue(label: string, value?: string): Paragraph[] {
  const text = clean(value);

  if (!text) return [];

  return [
    new Paragraph({
      spacing: {
        after: 70,
      },
      children: [
        new TextRun({
          text: `${label}: `,
          bold: true,
          color: NAVY,
          size: 19,
          font: "Arial",
        }),
        new TextRun({
          text,
          color: MUTED,
          size: 19,
          font: "Arial",
        }),
      ],
    }),
  ];
}

function addDateRange(start?: string, end?: string): string {
  const first = clean(start);
  const last = clean(end);

  if (first && last) return `${first} – ${last}`;

  return first || last;
}

function addPersonalInformation(
  data: ResumeData,
  photoBytes?: Uint8Array,
): Paragraph[] {
  const personal = data.personal;
  const paragraphs: Paragraph[] = [];

  if (photoBytes) {
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: {
          after: 100,
        },
        children: [
          new ImageRun({
            data: photoBytes,
            transformation: {
              width: 88,
              height: 88,
            },
            type: "png",
          }),
        ],
      }),
    );
  }

  if (clean(personal.name)) {
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: {
          after: 80,
        },
        children: [
          new TextRun({
            text: personal.name,
            bold: true,
            color: NAVY,
            size: 36,
            font: "Arial",
          }),
        ],
      }),
    );
  }

  if (clean(personal.title)) {
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: {
          after: 140,
        },
        children: [
          new TextRun({
            text: personal.title,
            color: BURGUNDY,
            bold: true,
            size: 22,
            font: "Arial",
          }),
        ],
      }),
    );
  }

  const contactDetails = [
    personal.email,
    personal.phone,
    personal.location,
    personal.linkedin,
    personal.github,
    personal.portfolio,
    personal.website,
  ]
    .map(clean)
    .filter(Boolean);

  if (contactDetails.length > 0) {
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: {
          after: 180,
        },
        children: [
          new TextRun({
            text: contactDetails.join("  |  "),
            color: MUTED,
            size: 17,
            font: "Arial",
          }),
        ],
      }),
    );
  }

  if (clean(personal.summary)) {
    paragraphs.push(addSectionHeading("Professional Summary"));

    paragraphs.push(
      ...addParagraph(personal.summary, {
        size: 19,
        spacing: 100,
      }),
    );
  }

  return paragraphs;
}

function addExperience(data: ResumeData): Paragraph[] {
  if (!data.experiences.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Work Experience")];

  data.experiences.forEach((item) => {
    const date = addDateRange(item.startDate, item.endDate);

    const details = [item.company, item.location, item.employmentType]
      .map(clean)
      .filter(Boolean)
      .join(" • ");

    paragraphs.push(
      new Paragraph({
        spacing: {
          before: 100,
          after: 50,
        },
        children: addText(item.role, {
          bold: true,
          size: 21,
        }),
      }),
    );

    if (details || date) {
      paragraphs.push(
        new Paragraph({
          spacing: {
            after: 70,
          },
          children: [
            ...addText(details, {
              color: MUTED,
              size: 18,
            }),
            ...(details && date
              ? [
                  new TextRun({
                    text: "  |  ",
                    color: MUTED,
                    size: 18,
                  }),
                ]
              : []),
            ...addText(date, {
              color: MUTED,
              size: 18,
            }),
          ],
        }),
      );
    }

    paragraphs.push(...addParagraph(item.description));

    const achievements = clean(item.achievements)
      .split("\n")
      .map((entry) => entry.trim())
      .filter(Boolean);

    achievements.forEach((achievement) => {
      paragraphs.push(...addBullet(achievement));
    });
  });

  return paragraphs;
}

function addEducation(data: ResumeData): Paragraph[] {
  if (!data.education.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Education")];

  data.education.forEach((item) => {
    paragraphs.push(
      new Paragraph({
        spacing: {
          before: 100,
          after: 50,
        },
        children: addText(item.degree, {
          bold: true,
          size: 21,
        }),
      }),
    );

    const details = [
      item.school,
      item.location,
      addDateRange(item.startDate, item.endDate),
    ]
      .map(clean)
      .filter(Boolean)
      .join(" • ");

    paragraphs.push(
      ...addParagraph(details, {
        color: MUTED,
        size: 18,
      }),
    );

    paragraphs.push(...addParagraph(item.achievements));
  });

  return paragraphs;
}

function addSkills(data: ResumeData): Paragraph[] {
  const groups = [
    {
      label: "Technical Skills",
      value: data.technicalSkills,
    },
    {
      label: "Soft Skills",
      value: data.softSkills,
    },
    {
      label: "Tools",
      value: data.tools,
    },
  ];

  const populated = groups.filter((group) => clean(group.value));

  if (!populated.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Skills")];

  populated.forEach((group) => {
    paragraphs.push(...addLabelValue(group.label, group.value));
  });

  return paragraphs;
}

function addProjects(data: ResumeData): Paragraph[] {
  if (!data.projects.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Projects")];

  data.projects.forEach((item) => {
    paragraphs.push(
      new Paragraph({
        spacing: {
          before: 100,
          after: 50,
        },
        children: addText(item.name, {
          bold: true,
          size: 21,
        }),
      }),
    );

    paragraphs.push(
      ...addParagraph(item.role, {
        color: MUTED,
        size: 18,
      }),
    );

    paragraphs.push(...addParagraph(item.description));

    paragraphs.push(...addLabelValue("Technologies", item.technologies));

    paragraphs.push(...addLabelValue("Project URL", item.url));
  });

  return paragraphs;
}

function addCertifications(data: ResumeData): Paragraph[] {
  if (!data.certifications.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Certifications")];

  data.certifications.forEach((item) => {
    paragraphs.push(
      new Paragraph({
        spacing: {
          before: 100,
          after: 50,
        },
        children: addText(item.name, {
          bold: true,
          size: 20,
        }),
      }),
    );

    paragraphs.push(...addLabelValue("Issuer", item.issuer));
    paragraphs.push(...addLabelValue("Issued", item.issueDate));
    paragraphs.push(...addLabelValue("Expires", item.expiryDate));

    paragraphs.push(...addLabelValue("Credential", item.credentialUrl));
  });

  return paragraphs;
}

function addAchievements(data: ResumeData): Paragraph[] {
  if (!data.achievements.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Achievements")];

  data.achievements.forEach((item) => {
    paragraphs.push(
      new Paragraph({
        spacing: {
          before: 100,
          after: 50,
        },
        children: addText(item.title, {
          bold: true,
          size: 20,
        }),
      }),
    );

    paragraphs.push(
      ...addParagraph(
        [item.organization, item.date].map(clean).filter(Boolean).join(" • "),
        {
          color: MUTED,
          size: 18,
        },
      ),
    );

    paragraphs.push(...addParagraph(item.description));
  });

  return paragraphs;
}

function addLanguages(data: ResumeData): Paragraph[] {
  if (!data.languages.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Languages")];

  data.languages.forEach((item) => {
    paragraphs.push(...addLabelValue(item.name, item.proficiency));
  });

  return paragraphs;
}

function addVolunteer(data: ResumeData): Paragraph[] {
  if (!data.volunteer.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("Volunteer Experience")];

  data.volunteer.forEach((item) => {
    paragraphs.push(
      new Paragraph({
        spacing: {
          before: 100,
          after: 50,
        },
        children: addText(item.role, {
          bold: true,
          size: 20,
        }),
      }),
    );

    const details = [
      item.organization,
      item.location,
      addDateRange(item.startDate, item.endDate),
    ]
      .map(clean)
      .filter(Boolean)
      .join(" • ");

    paragraphs.push(
      ...addParagraph(details, {
        color: MUTED,
        size: 18,
      }),
    );

    paragraphs.push(...addParagraph(item.description));
  });

  return paragraphs;
}

function addReferences(data: ResumeData): Paragraph[] {
  if (!data.references.length) return [];

  const paragraphs: Paragraph[] = [addSectionHeading("References")];

  data.references.forEach((item) => {
    paragraphs.push(
      new Paragraph({
        spacing: {
          before: 100,
          after: 50,
        },
        children: addText(item.name, {
          bold: true,
          size: 20,
        }),
      }),
    );

    paragraphs.push(
      ...addParagraph(
        [item.position, item.organization, item.relationship]
          .map(clean)
          .filter(Boolean)
          .join(" • "),
        {
          color: MUTED,
          size: 18,
        },
      ),
    );

    paragraphs.push(...addLabelValue("Phone", item.phone));
    paragraphs.push(...addLabelValue("Email", item.email));
  });

  return paragraphs;
}

export async function exportWord(
  data: ResumeData,
  paper: PaperSize,
): Promise<void> {
  const safeName =
    clean(data.personal.name)
      .replace(/[<>:"/\\|?*]/g, "")
      .replace(/\s+/g, "-")
      .toLowerCase() || "resume";

  const photoBytes = await getPhotoBytes(data.personal.photo);

  const children: Paragraph[] = [
    ...addPersonalInformation(data, photoBytes),
    ...addExperience(data),
    ...addEducation(data),
    ...addSkills(data),
    ...addProjects(data),
    ...addCertifications(data),
    ...addAchievements(data),
    ...addLanguages(data),
    ...addVolunteer(data),
    ...addReferences(data),
  ];

  const wordDocument = new Document({
    creator: "achievo.",
    title: `${clean(data.personal.name) || "Resume"} - Resume`,
    description: "Resume created using achievo.",
    styles: {
      default: {
        document: {
          run: {
            font: "Arial",
            size: 20,
            color: NAVY,
          },
          paragraph: {
            spacing: {
              after: 100,
            },
          },
        },
        heading2: {
          run: {
            font: "Arial",
            bold: true,
            color: BURGUNDY,
            size: 20,
          },
          paragraph: {
            spacing: {
              before: 240,
              after: 100,
            },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: Math.round(paper.width * 15),
              height: Math.round(paper.height * 15),
            },
            margin: {
              top: 850,
              right: 900,
              bottom: 850,
              left: 900,
            },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(wordDocument);
  const url = URL.createObjectURL(blob);
  const link = window.document.createElement("a");

  link.href = url;
  link.download = `${safeName}-resume.docx`;

  window.document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
