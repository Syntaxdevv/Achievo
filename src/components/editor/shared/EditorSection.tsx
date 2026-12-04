
import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { sectionTitleClass } from "../../../types/editorStyles";

type EditorSectionProps = {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
};

export default function EditorSection({
  title,
  description,
  icon,
  children,
  defaultOpen = true,
}: EditorSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section className="border-b border-[#E9E4D9] py-6">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex w-full items-start justify-between gap-4 text-left">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 text-[#B42335]">{icon}</span>

          <div>
            <h2 className={sectionTitleClass}>{title}</h2>
            <p className="mt-1 text-xs leading-5 text-[#858B91]">
              {description}
            </p>
          </div>
        </div>

        <span className="mt-0.5 text-[#737B85]">
          {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
        </span>
      </button>

      {isOpen && <div className="mt-5 space-y-4">{children}</div>}
    </section>
  );
}
