import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import TemplatesNavbar from "../components/templates/TemplatesNavbar";
import TemplateFilters from "../components/templates/TemplateFilters";
import TemplateGrid from "../components/templates/TemplateGrid";
import TemplatePreviewModal from "../components/templates/TemplatePreviewModal";
import EmptyTemplates from "../components/templates/EmptyTemplates";
import { templates, categories } from "../data/templateSamples";
import type { Template } from "../components/templates/TemplateCard";

const gridBackground = {
  backgroundImage: `
    linear-gradient(to right, rgba(59,48,43,0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59,48,43,0.07) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
  backgroundPosition: "0 0",
};

export default function Templates() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    null,
  );

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        template.name.toLowerCase().includes(query) ||
        template.category.toLowerCase().includes(query) ||
        template.description.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "All" || template.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const handleUseTemplate = (id: number) => {
    navigate(`/editor/${id}`);
  };

  const handleResetFilters = () => {
    setSearch("");
    setActiveCategory("All");
  };

  return (
    <div
      className="min-h-screen bg-white text-[#3B302B]"
      style={gridBackground} >
      <TemplatesNavbar />

      <main className="mx-auto max-w-[1440px] px-6 pb-20 pt-10 lg:px-12 lg:pt-14">
        <section className="mb-10">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="text-[32px] font-bold leading-tight tracking-[-1.3px] text-[#3B302B] sm:text-[40px]">
                Choose a resume template
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#82766F]">
                Start with a professionally structured layout. Customize your
                information and create a resume that presents your
                qualifications clearly.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#82766F]">
              <FileText size={16} className="text-[#994B32]" />
              <span>{templates.length} available templates</span>
            </div>
          </div>
        </section>

        <TemplateFilters
          search={search}
          setSearch={setSearch}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          categories={categories}/>

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#3B302B]">
              {search || activeCategory !== "All"
                ? "Matching templates"
                : "All resume templates"}
            </h2>

            <p className="mt-1 text-xs text-[#82766F]">
              Showing {filteredTemplates.length} of {templates.length} designs
            </p>
          </div>

          {(search || activeCategory !== "All") && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-[#994B32] transition hover:text-[#7F3E2C]">
              Clear filters
            </button>
          )}
        </div>

        {filteredTemplates.length > 0 ? (
          <TemplateGrid
            templates={filteredTemplates}
            onPreview={setSelectedTemplate}
            onUse={handleUseTemplate}/>
        ) : (
          <EmptyTemplates onReset={handleResetFilters} />
        )}
      </main>

      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
        onUse={handleUseTemplate}
      />
    </div>
  );
}
