
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const gridBackground = {
  backgroundImage: `
    linear-gradient(to right, rgba(59,48,43,0.09) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59,48,43,0.09) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
  backgroundPosition: "0 0",
};

export default function AboutSection() {
  const navigate = useNavigate();

  const browseTemplates = () => navigate("/templates");

  return (
    <section
      id="career"
      className="relative scroll-mt-20 overflow-hidden bg-white px-6 py-24 sm:px-10 lg:px-16"
      style={gridBackground}
    >
      <div className="relative mx-auto max-w-[1250px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-7 text-[11px] font-semibold uppercase tracking-[3px] text-[#244A73]"
            >
              A little about Achievo
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-heading text-[clamp(3rem,5.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.065em] text-[#172033]"
            >
              More than
              <br />
              a resume.
              <br />
              <span className="text-[#244A73]">
                A step toward
                <br />
                your future.
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[470px] lg:ml-auto"
          >
            <p className="text-[17px] leading-[1.9] text-[#64748B]">
              Achievo is a modern, web-based resume builder designed to help you
              create a professional resume with ease.
            </p>

            <p className="mt-6 text-[17px] leading-[1.9] text-[#64748B]">
              With clean designs and simple tools, we make it easier to organize
              your experience, showcase your skills, and present yourself with
              confidence.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.35 }}>
              <button
                type="button"
                onClick={browseTemplates}
                className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#172033] transition-colors hover:text-[#3B82F6]">
                Discover Achievo
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
