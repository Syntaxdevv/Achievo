
import type { ResumePersonal, ResumeStyle } from "../../../types/resume";

interface ContactDetailsProps {
  personal: ResumePersonal;
  style?: ResumeStyle;
  fontScale?: number;
  textColor?: string;
  labelColor?: string;
  layout?: "row" | "column";
}

export default function ContactDetails({
  personal,
  style,
  fontScale = 1,
  textColor,
  labelColor,
  layout,
}: ContactDetailsProps) {
  const contacts = [
    { label: "Email", value: personal.email },
    { label: "Phone", value: personal.phone },
    { label: "Location", value: personal.location },
    { label: "LinkedIn", value: personal.linkedin },
    { label: "GitHub", value: personal.github },
    {
      label: "Website",
      value: personal.portfolio || personal.website,
    },
  ].filter((contact) => contact.value);

  if (contacts.length === 0) return null;

  const isModern = style === "modern";
  const isColumn = layout
    ? layout === "column"
    : isModern;

  return (
    <div
      className={`mt-2 text-left leading-relaxed ${
        isColumn
          ? "flex flex-col items-start gap-y-1"
          : "flex flex-wrap items-center gap-x-3 gap-y-1"
      }`}
      style={{
        fontSize: `${9.5 * fontScale}px`,
        color:
          textColor ??
          (isModern ? "#CBD5E1" : "#4B5563"),
      }}
    >
      {contacts.map((contact) => (
        <span
          key={contact.label}
          className="max-w-full break-words"
        >
          <span
            className="mr-1 font-semibold"
            style={{
              color:
                labelColor ??
                (isModern ? "#FFFFFF" : undefined),
            }}
          >
            {contact.label}:
          </span>

          {contact.value}
        </span>
      ))}
    </div>
  );
}
