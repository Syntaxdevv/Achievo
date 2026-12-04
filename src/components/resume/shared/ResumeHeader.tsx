import type { ResumePersonal, ResumeStyle } from "../../../types/resume";
import ContactDetails from "./ContactDetails";

interface ResumeHeaderProps {
  personal: ResumePersonal;
  style: ResumeStyle;
  fontScale?: number;
}

export default function ResumeHeader({
  personal,
  style,
  fontScale = 1,
}: ResumeHeaderProps) {
  return (
    <header className="mb-4 flex items-start justify-between gap-4 !text-left">
      <div className="min-w-0 flex-1">
        <h1
          className="!text-left break-words font-bold leading-tight tracking-[-0.6px] text-[#17243A]"
          style={{ fontSize: `${20 * fontScale}px` }}
        >
          {personal.name || "Your Name"}
        </h1>

        {personal.title && (
          <p
            className="mt-1 !text-left font-medium text-gray-600"
            style={{ fontSize: `${10 * fontScale}px` }}>
            {personal.title}
          </p>
        )}

        <ContactDetails
          personal={personal}
          style={style}
          fontScale={fontScale}/>
      </div>

      {personal.photo && (
        <img
          src={personal.photo}
          alt="Profile"
          className="h-[88px] w-[76px] shrink-0 border border-[#E9E4D9] object-cover"
        />
      )}
    </header>
  );
}
