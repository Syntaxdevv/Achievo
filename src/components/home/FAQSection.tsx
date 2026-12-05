import Reveal from "./Reveal";

const gridBackground = {
  backgroundImage: `
    linear-gradient(to right, rgba(59,48,43,0.09) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59,48,43,0.09) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
  backgroundPosition: "0 0",
};

const questions = [
  {
    question: "What is Achievo?",
    answer:
      "Achievo is a resume builder that helps you create a clean and professional resume using ready-made templates and simple editing tools.",
  },
  {
    question: "Is Achievo free to use?",
    answer:
      "Yes! Achievo's available resume-building features and templates are free to use.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No account is required. You can start creating your resume directly through the Achievo website.",
  },
  {
    question: "Can I customize my resume?",
    answer:
      "Yes! You can personalize your resume by editing your information and choosing from the available professional templates.",
  },
  {
    question: "Can I download my resume as a PDF?",
    answer:
      "Yes. Once your resume is ready, you can download it as a PDF document.",
  },
  {
    question: "Can I edit my resume after creating it?",
    answer:
      "Yes. You can return to the editor and update your resume before downloading your finished document.",
  },
];

export default function FAQSection() {
  return (
    <section
      id="features"
      className="relative scroll-mt-20 overflow-hidden bg-white py-24 md:py-28"
      style={gridBackground}
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-[0.85fr_1.15fr] md:gap-16 lg:px-12">
        <Reveal>
          <div>
            <p className="mb-7 text-sm font-bold uppercase tracking-[0.18em] text-[#244A73]">
              FAQ
            </p>

            <h2 className="font-heading max-w-md text-5xl font-bold leading-[1.12] tracking-[-0.055em] text-[#172033] md:text-6xl lg:text-7xl">
              Questions?
              <br />
              We've got
              <br />
              answers.
            </h2>

            <p className="mt-10 max-w-md text-base leading-8 text-[#64748B] md:text-lg">
              Find answers to common questions about Achievo, its resume
              templates, editing tools, and downloading your resume.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="w-full border-t border-[#E2E8F0]">
            {questions.map((item) => (
              <details
                key={item.question}
                className="group border-b border-[#E2E8F0]"
              >
                <summary className="flex min-h-[88px] cursor-pointer list-none items-center justify-between gap-5 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-semibold tracking-[-0.025em] text-[#172033] transition-colors group-hover:text-[#3B82F6] md:text-xl">
                    {item.question}
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[#64748B] transition-all duration-300 group-open:rotate-180 group-open:border-[#244A73] group-open:text-[#244A73]">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </summary>

                <div className="max-w-xl pb-7 pr-12">
                  <p className="text-sm leading-7 text-[#64748B] md:text-base">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
