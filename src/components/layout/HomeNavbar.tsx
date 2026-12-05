import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function HomeNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navigation = [
    ["About", "#career"],
    ["How it works", "#how-it-works"],
    ["FAQ", "#faq"],
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-[#E2E8F0] bg-white/95 shadow-[0_2px_12px_rgba(23,43,77,0.04)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="relative mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-6 lg:px-10">
        <a
          href="/"
          className="flex items-center"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="font-heading text-[23px] font-extrabold tracking-[-1.3px] text-[#172B4D]">
            achievo<span className="text-[#3B82F6]">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-5 sm:flex sm:gap-8 lg:gap-10">
          {navigation.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-[11px] font-medium text-[#64748B] transition-colors hover:text-[#3B82F6] sm:text-[13px]"
            >
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center text-[#172B4D] transition-colors hover:text-[#3B82F6] sm:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-full border-b border-[#E2E8F0] bg-white shadow-[0_8px_20px_rgba(23,43,77,0.06)] sm:hidden">
            <div className="flex flex-col px-6 py-3">
              {navigation.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b border-[#E2E8F0] py-4 text-[13px] font-medium text-[#64748B] transition-colors last:border-b-0 hover:text-[#3B82F6]"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
