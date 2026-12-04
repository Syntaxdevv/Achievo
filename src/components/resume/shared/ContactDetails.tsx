import type { ResumePersonal, ResumeStyle } from "../../../types/resume";

interface ContactDetailsProps {
  personal: ResumePersonal;
  style: ResumeStyle;
  fontScale?: number;
}

export default function ContactDetails({
  personal,
  style,
  fontScale = 1,
}: ContactDetailsProps) {
  const contacts = [
    { label: "Email", value: personal.email },
    { label: "Phone", value: personal.phone },
    { label: "Location", value: personal.location },
    { label: "LinkedIn", value: personal.linkedin },
    { label: "Github", value: personal.github },
    {
      label: "Website",
      value: personal.portfolio || personal.website,
    },
  ].filter((contact) => contact.value);

  const isModern = style === "modern";

  return (
    <div
      className={`mt-2 text-left leading-relaxed ${
        isModern
          ? "flex flex-col items-start gap-y-1 text-slate-300"
          : "flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-600"
      }`}
      style={{ fontSize: `${9.5 * fontScale}px` }} >
      {contacts.map((contact) => (
        <span
          key={contact.label}
          className={`max-w-full ${
            isModern ? "break-all" : "break-words"
          }`}>
          <span className="mr-1 font-semibold">
            {contact.label}:
          </span>
          {contact.value}
        </span>
      ))}
    </div>
  );
}
