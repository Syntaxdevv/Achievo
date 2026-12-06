import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Particle = {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
};

const colors = [
  "#D4A373",
  "#E9AFA3",
  "#F4C95D",
  "#E07A5F",
  "#A58A5F",
  "#F2D0A4",
  "#C08497",
  "#F7E7CE",
];

export default function TapEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    let id = 0;

    const handleTap = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const burst = Array.from({ length: 18 }, (_, index) => ({
        id: id++,
        x: event.clientX,
        y: event.clientY,
        angle: (index * 360) / 18,
        distance: 45 + Math.random() * 65,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      setParticles((current) => [...current, ...burst]);

      const burstIds = new Set(burst.map((particle) => particle.id));

      window.setTimeout(() => {
        setParticles((current) =>
          current.filter((particle) => !burstIds.has(particle.id)),
        );
      }, 800);
    };

    window.addEventListener("pointerdown", handleTap);

    return () => {
      window.removeEventListener("pointerdown", handleTap);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => {
          const radians = (particle.angle * Math.PI) / 180;

          return (
            <motion.span
              key={particle.id}
              initial={{
                x: particle.x,
                y: particle.y,
                opacity: 1,
                scale: 0,
              }}
              animate={{
                x: particle.x + Math.cos(radians) * particle.distance,
                y: particle.y + Math.sin(radians) * particle.distance,
                opacity: 0,
                scale: 1,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute rounded-full"
              style={{
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
                boxShadow: `0 0 8px ${particle.color}`,
              }}/>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
