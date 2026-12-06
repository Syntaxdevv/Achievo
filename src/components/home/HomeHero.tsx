import { useEffect, useRef, useState } from "react";
import {
  useReducedMotion,
  useMotionValue,
  useSpring,
  motion,
} from "framer-motion";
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
          className="ml-0.5 inline-block h-[0.8em] w-[2px] animate-pulse bg-[#3B82F6] align-middle"
        />
      )}
    </span>
  );
}

function ResumeHeading({ children }: { children: string }) {
  return (
    <div className="mb-2 mt-4 border-b border-[#DCE1E8] pb-1">
      <h4 className="text-[7px] font-bold uppercase tracking-[1.1px] text-[#243B5A]">
        {children}
      </h4>
    </div>
  );
}

function ModernResume() {
  return (
    <div className="w-[270px] min-h-[350px] border border-[#E1E4E8] bg-[#FFFEFC] px-6 py-7 text-left shadow-[0_24px_60px_rgba(23,32,51,0.18)]">
      <div className="border-b-2 border-[#263E59] pb-4">
        <h3 className="text-[21px] font-bold tracking-[-1px] text-[#1D2939]">
          Olivia Bennett
        </h3>

        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[1.8px] text-[#52718F]">
          Product Designer
        </p>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[6.5px] text-[#667085]">
          <span>olivia.bennett@email.com</span>
          <span>+1 415 555 0192</span>
          <span>San Francisco, CA</span>
          <span>linkedin.com/in/oliviabennett</span>
        </div>
      </div>

      <ResumeHeading>Professional Summary</ResumeHeading>

      <p className="text-[7px] leading-[1.8] text-[#475467]">
        Product Designer with 4+ years of experience designing intuitive digital
        products. Skilled in translating complex user needs into accessible,
        thoughtful, and visually consistent experiences.
      </p>

      <ResumeHeading>Experience</ResumeHeading>

      <div className="mb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-[8px] font-bold text-[#26364A]">
              Product Designer
            </h4>
            <p className="mt-0.5 text-[7px] font-medium text-[#52718F]">
              Northstar Digital
            </p>
          </div>

          <span className="whitespace-nowrap text-[6px] text-[#8792A2]">
            2022–Present
          </span>
        </div>

        <ul className="mt-2 list-disc space-y-1 pl-3 text-[6.5px] leading-[1.7] text-[#596579]">
          <li>
            Designed responsive interfaces for web and mobile applications.
          </li>
          <li>Collaborated with developers to improve product usability.</li>
          <li>Created reusable components and design system guidelines.</li>
        </ul>
      </div>

      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-[8px] font-bold text-[#26364A]">
              Junior UI Designer
            </h4>
            <p className="mt-0.5 text-[7px] font-medium text-[#52718F]">
              Pixel & Co.
            </p>
          </div>

          <span className="whitespace-nowrap text-[6px] text-[#8792A2]">
            2020–2022
          </span>
        </div>

        <ul className="mt-2 list-disc space-y-1 pl-3 text-[6.5px] leading-[1.7] text-[#596579]">
          <li>Prepared wireframes and interactive prototypes.</li>
          <li>Worked with the design team on client projects.</li>
        </ul>
      </div>

      <ResumeHeading>Education</ResumeHeading>

      <h4 className="text-[8px] font-bold text-[#26364A]">
        B.S. Information Technology
      </h4>

      <p className="mt-0.5 text-[7px] text-[#667085]">
        University of California · 2020
      </p>

      <ResumeHeading>Technical Skills</ResumeHeading>

      <p className="text-[7px] leading-[1.8] text-[#596579]">
        Figma · Adobe XD · Prototyping · User Research · Wireframing · Design
        Systems · HTML · CSS
      </p>
    </div>
  );
}

function ClassicResume() {
  return (
    <div className="flex w-[270px] min-h-[350px] overflow-hidden border border-[#E1E4E8] bg-[#FFFEFC] text-left shadow-[0_24px_60px_rgba(23,32,51,0.18)]">
      <aside className="w-[88px] shrink-0 bg-[#24364B] px-3 py-6 text-white">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#D7E0E9] text-[14px] font-bold text-[#24364B]">
          MC
        </div>

        <h3 className="text-center text-[9px] font-bold leading-tight">
          Michael Carter
        </h3>

        <p className="mt-1 text-center text-[6px] leading-[1.5] text-[#D1DCE7]">
          Network Technician
        </p>

        <div className="my-4 h-px bg-white/25" />

        <h4 className="mb-2 text-[6px] font-bold uppercase tracking-[1px] text-[#D1DCE7]">
          Contact
        </h4>

        <div className="space-y-2 break-words text-[5.5px] leading-[1.5] text-[#EDF2F7]">
          <p>michael.carter@email.com</p>
          <p>+1 312 555 0184</p>
          <p>Chicago, Illinois</p>
          <p>linkedin.com/in/mcarter</p>
        </div>

        <div className="my-4 h-px bg-white/25" />

        <h4 className="mb-2 text-[6px] font-bold uppercase tracking-[1px] text-[#D1DCE7]">
          Skills
        </h4>

        <div className="space-y-2 text-[6px] text-[#EDF2F7]">
          <p>Network Configuration</p>
          <p>Technical Support</p>
          <p>Hardware Repair</p>
          <p>Windows Server</p>
          <p>TCP/IP</p>
        </div>

        <div className="my-4 h-px bg-white/25" />

        <h4 className="mb-2 text-[6px] font-bold uppercase tracking-[1px] text-[#D1DCE7]">
          Certification
        </h4>

        <p className="text-[6px] leading-[1.6] text-[#EDF2F7]">
          CompTIA Network+
        </p>

        <p className="mt-1 text-[6px] leading-[1.6] text-[#EDF2F7]">
          Cisco Networking
        </p>
      </aside>

      <div className="min-w-0 flex-1 px-3 py-6">
        <ResumeHeading>Professional Profile</ResumeHeading>

        <p className="text-[6.5px] leading-[1.8] text-[#596579]">
          IT professional with experience supporting network infrastructure,
          maintaining computer systems, and resolving technical issues.
          Committed to reliable and efficient IT operations.
        </p>

        <ResumeHeading>Work Experience</ResumeHeading>

        <div className="mb-3">
          <h4 className="text-[7.5px] font-bold text-[#26364A]">
            Network Technician
          </h4>

          <p className="mt-0.5 text-[6px] font-medium text-[#52718F]">
            Tech Solutions Inc.
          </p>

          <p className="mt-0.5 text-[5.5px] text-[#8792A2]">
            January 2022 – Present
          </p>

          <ul className="mt-2 list-disc space-y-1 pl-3 text-[6px] leading-[1.7] text-[#596579]">
            <li>Maintained office network connectivity.</li>
            <li>Diagnosed hardware and software issues.</li>
            <li>Assisted employees with technical concerns.</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[7.5px] font-bold text-[#26364A]">
            IT Support Assistant
          </h4>

          <p className="mt-0.5 text-[6px] font-medium text-[#52718F]">
            Digital Systems Group
          </p>

          <p className="mt-0.5 text-[5.5px] text-[#8792A2]">
            June 2020 – December 2021
          </p>

          <ul className="mt-2 list-disc space-y-1 pl-3 text-[6px] leading-[1.7] text-[#596579]">
            <li>Installed and configured computer systems.</li>
            <li>Documented support requests and solutions.</li>
          </ul>
        </div>

        <ResumeHeading>Education</ResumeHeading>

        <h4 className="text-[7px] font-bold text-[#26364A]">
          B.S. Information Technology
        </h4>

        <p className="mt-1 text-[6px] leading-[1.6] text-[#667085]">
          Illinois State University
          <br />
          Graduated 2020
        </p>
      </div>
    </div>
  );
}

function FloatingResumes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const leftMotionX = useMotionValue(0);
  const leftMotionY = useMotionValue(0);
  const rightMotionX = useMotionValue(0);
  const rightMotionY = useMotionValue(0);

  const leftX = useSpring(leftMotionX, {
    stiffness: 100,
    damping: 18,
  });

  const leftY = useSpring(leftMotionY, {
    stiffness: 100,
    damping: 18,
  });

  const rightX = useSpring(rightMotionX, {
    stiffness: 100,
    damping: 18,
  });

  const rightY = useSpring(rightMotionY, {
    stiffness: 100,
    damping: 18,
  });

  useEffect(() => {
    if (reduceMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();

      if (!rect) return;

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        leftMotionX.set(0);
        leftMotionY.set(0);
        rightMotionX.set(0);
        rightMotionY.set(0);
        return;
      }

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      leftMotionX.set(x * 35);
      leftMotionY.set(y * 25);

      rightMotionX.set(x * -35);
      rightMotionY.set(y * -25);
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [reduceMotion, leftMotionX, leftMotionY, rightMotionX, rightMotionY]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 hidden overflow-hidden xl:block"
      aria-hidden="true" >
      <div className="absolute left-[5%] top-[30%] animate-resume-left">
        <motion.div style={{ x: leftX, y: leftY }}>
          <div className="origin-center scale-[0.58] rotate-[-8deg]">
            <ModernResume />
          </div>
        </motion.div>
      </div>

      <div className="absolute right-[5%] top-[33%] animate-resume-right">
        <motion.div style={{ x: rightX, y: rightY }}>
          <div className="origin-center scale-[0.58] rotate-[8deg]">
            <ClassicResume />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function HomeHero() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const browseTemplates = () => navigate("/templates");

  return (
    <section
      className="relative flex min-h-[calc(100svh-64px)] items-start justify-center overflow-hidden bg-white px-6 pb-24 pt-[110px] text-center sm:pb-28 sm:pt-[140px] lg:pb-24 lg:pt-[145px]"
      style={gridBackground}
    >
      <FloatingResumes />

      <div className="relative z-10 mx-auto w-full max-w-[900px]">
        <h1
          aria-label="Turn your ambition into achievement."
          className="min-h-[100px] font-heading text-[43px] font-bold leading-[1.13] tracking-[-2.4px] text-[#172033] sm:min-h-[145px] sm:text-6xl lg:min-h-[175px] lg:text-[76px] lg:leading-[1.1] lg:tracking-[-3.8px]"
        >
          <Typewriter text="Turn your ambition" speed={35} />
          <br />

          <Typewriter text="into " speed={35} delay={650} />

          <span className="font-editorial font-normal italic text-[#244A73]">
            <Typewriter text="achievement." speed={35} delay={850} />
          </span>
        </h1>

        <p className="mx-auto mt-8 min-h-[64px] max-w-[570px] text-[15px] leading-[2] text-[#64748B] sm:text-[16px]">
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
          }}>
          <button
            onClick={browseTemplates}
            className="group inline-flex items-center justify-center rounded-full bg-[#172B4D] px-9 py-[17px] text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244A73]">
            Create Resume
            <ArrowRight
              className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
              size={17}/>
          </button>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12px] font-medium text-[#64748B]">
            {["Easy to use", "Customizable designs", "PDF export"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <Check size={14} strokeWidth={2} className="text-[#3B82F6]" />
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

          @keyframes resumeLeft {
            0%, 100% {
              transform: translateY(0) rotate(-1deg);
            }
            50% {
              transform: translateY(-12px) rotate(1deg);
            }
          }

          @keyframes resumeRight {
            0%, 100% {
              transform: translateY(0) rotate(1deg);
            }
            50% {
              transform: translateY(-15px) rotate(-1deg);
            }
          }

          .animate-resume-left {
            animation: resumeLeft 7s ease-in-out infinite;
          }

          .animate-resume-right {
            animation: resumeRight 8s ease-in-out infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-resume-left,
            .animate-resume-right {
              animation: none;
            }
          }
        `}
      </style>
    </section>
  );
}
