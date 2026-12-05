import { Heart } from "lucide-react";

const gridBackground = {
  backgroundImage: `
    linear-gradient(to right, rgba(59,48,43,0.09) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59,48,43,0.09) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
  backgroundPosition: "0 0",
};

export default function HomeFooter() {
  return (
    <footer
      className="relative overflow-hidden bg-white px-6 py-8"
      style={gridBackground}>
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-5">
        <div className="flex flex-wrap items-center justify-center gap-3 text-[14px] text-[#64748B] sm:gap-6">
          <span>© 2026 Achievo.</span>

          <span className="hidden h-5 w-px bg-[#E2E8F0] sm:block" />

          <span className="flex items-center gap-2">
            Created by
            <strong className="font-semibold text-[#172033]">Sheik</strong>
            <Heart size={16} fill="#3B82F6" stroke="#3B82F6" />
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-transparent text-[#64748B] transition-all duration-300 hover:-translate-y-1 hover:border-[#244A73] hover:bg-[#244A73] hover:text-white">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3.01 0 4.27-2.6 5.21-5.08 5.48.4.35.75 1.02.75 2.06V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>

          <a
            href="https://www.facebook.com/sheikacosta12"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-transparent text-[#64748B] transition-all duration-300 hover:-translate-y-1 hover:border-[#244A73] hover:bg-[#244A73] hover:text-white" >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true">
              <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
