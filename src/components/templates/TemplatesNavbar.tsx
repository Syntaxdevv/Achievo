
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function TemplatesNavbar() {
  const navigate = useNavigate();

  return (
    <header className="relative z-30 border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-6 lg:px-12">
        <button
          onClick={() => navigate("/")}
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "22px",
            fontWeight: 900,
            lineHeight: 1,
            WebkitTextStroke: "0.4px currentColor",
          }}
          className="tracking-[-1.8px] text-[#172B4D]"
        >
          achievo<span className="text-[#3B82F6]">.</span>
        </button>

        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] px-4 py-2 text-sm font-semibold text-[#17243A] transition hover:border-[#244A73] hover:text-[#244A73]"
        >
          <ArrowLeft size={16} />
          Back
        </button>
      </div>
    </header>
  );
}
