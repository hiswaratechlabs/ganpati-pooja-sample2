import React from "react";
import { motion } from "framer-motion";

export default function Marquee({ text }: { text: string }) {
  return (
    <div className="relative flex w-full overflow-hidden border-y border-amber-500/10 bg-amber-500/5 py-4">
      <div className="flex w-max min-w-full shrink-0 animate-marquee items-center justify-around gap-10 whitespace-nowrap">
        {/* We repeat the text to ensure a seamless infinite scroll */}
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="font-cinzel text-sm tracking-[0.3em] text-amber-200/50"
          >
            {text}
          </span>
        ))}
      </div>
      <div className="absolute top-0 flex w-max min-w-full shrink-0 animate-marquee2 items-center justify-around gap-10 whitespace-nowrap py-4">
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="font-cinzel text-sm tracking-[0.3em] text-amber-200/50"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
