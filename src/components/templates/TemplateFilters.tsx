import { Search } from "lucide-react";

type TemplateFiltersProps = {
  search: string;
  setSearch: (value: string) => void;
  activeCategory: string;
  setActiveCategory: (value: string) => void;
  categories: string[];
};

export default function TemplateFilters({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
  categories,
}: TemplateFiltersProps) {
  return (
    <section className="mb-8 border-y border-[#E6E8EB] bg-white px-4 py-4 sm:px-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-[390px]">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9299A1]"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search templates..."
            className="h-11 w-full rounded-md border border-[#E2E5E9] bg-white pl-11 pr-4 text-sm text-[#17243A] outline-none transition placeholder:text-[#A0A5AC] focus:border-[#B42335] focus:ring-2 focus:ring-[#B42335]/10"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-md px-4 py-2.5 text-xs font-semibold transition ${
                activeCategory === category
                  ? "bg-[#17243A] text-white"
                  : "border border-[#E5E7EB] bg-white text-[#667080] hover:border-[#17243A] hover:text-[#17243A]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
