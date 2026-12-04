import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const gridBackground = {
  backgroundImage: `
    linear-gradient(to right, rgba(59,48,43,0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59,48,43,0.07) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
  backgroundPosition: "0 0",
};

function Typewriter({
  text,
  delay = 0,
  speed = 100,
}: {
  text: string;
  delay?: number;
  speed?: number;
}) {
  const [displayed, setDisplayed] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setDisplayed("");

    if (reduceMotion) {
      setDisplayed(text);
      return;
    }

    let index = 0;
    let interval: ReturnType<typeof setInterval> | undefined;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));

        if (index >= text.length && interval) {
          clearInterval(interval);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, speed, reduceMotion]);

  return (
    <span>
      {displayed}
      {!reduceMotion && displayed.length < text.length && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[0.8em] w-[2px] animate-pulse bg-[#994B32] align-middle"
        />
      )}
    </span>
  );
}

export default function HomeHero() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const browseTemplates = () => navigate("/templates");

  return (
    <section
      className="relative flex min-h-[calc(100svh-64px)] items-start justify-center overflow-hidden bg-white px-6 pb-24 pt-[110px] text-center sm:pb-28 sm:pt-[140px] lg:pb-24 lg:pt-[180px]"
      style={gridBackground}
    >
      <div className="mx-auto w-full max-w-[900px]">
        <h1
          aria-label="Turn your ambition into achievement."
          className="min-h-[100px] font-heading text-[43px] font-bold leading-[1.13] tracking-[-2.4px] text-[#3B302B] sm:min-h-[145px] sm:text-6xl lg:min-h-[175px] lg:text-[76px] lg:leading-[1.1] lg:tracking-[-3.8px]"
        >
          <Typewriter text="Turn your ambition" speed={35} />
          <br />
          <Typewriter text="into " speed={35} delay={650} />
          <span className="font-editorial font-normal italic text-[#994B32]">
            <Typewriter text="achievement." speed={35} delay={850} />
          </span>
        </h1>

        <p className="mx-auto mt-8 min-h-[64px] max-w-[570px] text-[15px] leading-[2] text-[#82766F] sm:text-[16px]">
          Create a resume that reflects your potential. Choose a design, make it
          yours, and take the next step in your career.
        </p>

        <div
          className="mt-10"
          style={{
            opacity: reduceMotion ? 1 : 0,
            animation: reduceMotion
              ? "none"
              : "heroContentReveal 0.7s ease forwards 1.8s",
          }}
        >
          <button
            onClick={browseTemplates}
            className="group inline-flex items-center justify-center rounded-full bg-[#994B32] px-9 py-[17px] text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7F3E2C]"
          >
            Create Resume
            <ArrowRight
              className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
              size={17}
            />
          </button>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12px] font-medium text-[#82766F]">
            {["Easy to use", "Customizable designs", "PDF export"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <Check size={14} strokeWidth={2} className="text-[#994B32]" />
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes heroContentReveal {
            from {
              opacity: 0;
              transform: translateY(12px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
}
