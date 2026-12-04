import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const gridBackground = {
  backgroundImage: `
    linear-gradient(to right, rgba(59,48,43,0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59,48,43,0.07) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
  backgroundPosition: "0 0",
};

const steps = [
  {
    number: "01",
    label: "01 — SELECT",
    title: "Choose your template.",
    description:
      "Browse professional resume designs and choose the layout that best represents your professional style.",
    image: "/template.png",
    alt: "Resume template selection",
  },
  {
    number: "02",
    label: "02 — PERSONALIZE",
    title: "Make it yours.",
    description:
      "Add your personal information, education, work experience, and skills. Shape every detail around your own story.",
    image: "/editor.png",
    alt: "Resume editor interface",
  },
  {
    number: "03",
    label: "03 — DOWNLOAD",
    title: "Ready for what's next.",
    description:
      "Review your resume and export your completed document as a PDF, ready for your next application.",
    image: "/DOWNLOAD.png",
    alt: "Completed resume ready for download",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 overflow-hidden bg-white px-6 py-24"
      style={gridBackground}
    >
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-20 text-center">
          <span className="mb-4 inline-block text-sm font-bold uppercase tracking-[0.22em] text-[#994B32]">
            How it works
          </span>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#3B302B] sm:text-4xl">
            Three steps to your next opportunity.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base font-semibold leading-8 text-[#82766F]">
            Create a professional resume with a simple process designed to help
            you move forward with confidence.
          </p>
        </Reveal>

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 1.5,
              ease: "easeInOut",
            }}
            className="absolute bottom-10 left-5 top-10 w-px origin-top bg-[#994B32]/50 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-20 md:space-y-28">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={step.number}
                  className="relative grid grid-cols-1 items-center gap-8 pl-14 md:grid-cols-[1fr_80px_1fr] md:gap-8 md:pl-0"
                >
                  <motion.div
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, x: isLeft ? -35 : 35 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.7,
                      ease: "easeOut",
                    }}
                    className={`${
                      isLeft
                        ? "md:col-start-1 md:row-start-1 md:text-right"
                        : "md:col-start-3 md:row-start-1 md:text-left"
                    }`}
                  >
                    <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#994B32]">
                      {step.label}
                    </span>

                    <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#3B302B] sm:text-4xl">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-base font-semibold leading-8 text-[#82766F]">
                      {step.description}
                    </p>
                  </motion.div>

                  <div className="absolute left-5 top-0 z-10 flex -translate-x-1/2 items-center justify-center md:relative md:left-auto md:top-auto md:col-start-2 md:row-start-1 md:translate-x-0">
                    <motion.div
                      initial={
                        reduceMotion ? false : { scale: 0.6, opacity: 0 }
                      }
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.5,
                        delay: reduceMotion ? 0 : 0.15,
                      }}
                      className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#994B32]/60 bg-white font-heading text-lg font-extrabold text-[#3B302B] shadow-sm"
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  <motion.div
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, x: isLeft ? 35 : -35 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.7,
                      ease: "easeOut",
                    }}
                    className={`${
                      isLeft
                        ? "md:col-start-3 md:row-start-1"
                        : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    <div className="group overflow-hidden rounded-2xl border border-[#E8DED3] bg-white p-2 shadow-[0_8px_30px_rgba(59,48,43,0.06)] sm:p-3">
                      <img
                        src={step.image}
                        alt={step.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
