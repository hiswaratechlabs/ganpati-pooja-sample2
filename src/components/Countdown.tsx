import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TARGET = new Date("2026-09-14T09:00:00+05:30").getTime();

function getRemaining() {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const [t, setT] = useState(getRemaining());

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
      {units.map((u, i) => (
        <motion.div
          key={u.label}
          initial={{ opacity: 0, y: 30, rotateX: -40 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
          className="scene"
        >
          <div className="card-3d flex w-20 flex-col items-center rounded-2xl px-2 py-4 sm:w-24 sm:py-5">
            <span className="font-cinzel text-3xl font-bold text-gold-gradient sm:text-4xl tabular-nums">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-xs uppercase tracking-[0.2em] text-amber-200/70">
              {u.label}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
