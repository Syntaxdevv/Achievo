import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function TemplatesNavbar() {
  const navigate = useNavigate();

  return (
    <header className="relative z-30 border-b border-[#E8EAED] bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-6 lg:px-12">
        <button
          onClick={() => navigate("/")}
          className="text-[25px] font-bold tracking-[-1.3px]">
          achievo<span className="text-[#B42335]">.</span>
        </button>

        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-md border border-[#E9E4D9] px-4 py-2 text-sm font-semibold text-[#17243A] transition hover:border-[#B42335] hover:text-[#B42335]">
          <ArrowLeft size={16} />
          Back
        </button>
      </div>
    </header>
  );
}
