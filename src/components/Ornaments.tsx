"use client";

import React from "react";
import { motion } from "framer-motion";

export type MotifType =
  | "classic-crest"
  | "gunungan"
  | "botanical"
  | "art-deco"
  | "aceh-pinto"
  | "batak-gorga"
  | "minang-gonjong"
  | "betawi-balang"
  | "sunda-siger"
  | "bali-padma"
  | "bugis-phinisi"
  | "papua-cendrawasih";

export function ThemeOrnament({
  motif,
  color,
  className = "w-28 h-10",
}: {
  motif: MotifType;
  color: string;
  className?: string;
}) {
  if (motif === "gunungan") {
    return (
      <svg viewBox="0 0 140 56" fill="none" className={className} aria-hidden="true">
        <path d="M12 44H50M90 44H128" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
        <path d="M70 6C65 16 56 23 55 36C55 41 61 45 70 45C79 45 85 41 85 36C84 23 75 16 70 6Z" stroke={color} strokeWidth="1.1" />
        <path d="M70 13C67 20 62 25 61 35C61 38 65 41 70 41C75 41 79 38 79 35C78 25 73 20 70 13Z" stroke={color} strokeWidth="0.8" strokeOpacity="0.7" />
        <circle cx="70" cy="31" r="2.2" fill={color} />
      </svg>
    );
  }

  if (motif === "aceh-pinto") {
    return (
      <svg viewBox="0 0 160 52" fill="none" className={className} aria-hidden="true">
        <path d="M14 26H52M108 26H146" stroke={color} strokeWidth="0.85" strokeOpacity="0.6" />
        <path d="M80 7L96 26L80 45L64 26L80 7Z" stroke={color} strokeWidth="1.1" />
        <path d="M80 14C73 19 71 26 73 33C75 37 78 39 80 39C82 39 85 37 87 33C89 26 87 19 80 14Z" stroke={color} strokeWidth="0.9" />
        <circle cx="80" cy="26" r="2.3" fill={color} />
      </svg>
    );
  }

  if (motif === "batak-gorga") {
    return (
      <svg viewBox="0 0 160 52" fill="none" className={className} aria-hidden="true">
        <path d="M14 28H50M110 28H146" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
        <path d="M56 36C62 18 70 10 80 8C90 10 98 18 104 36H56Z" stroke={color} strokeWidth="1.1" />
        <path d="M68 28C72 20 76 17 80 17C84 17 88 20 92 28" stroke={color} strokeWidth="0.9" />
        <circle cx="80" cy="28" r="2.3" fill={color} />
      </svg>
    );
  }

  if (motif === "betawi-balang") {
    return (
      <svg viewBox="0 0 160 50" fill="none" className={className} aria-hidden="true">
        <path d="M16 25H46M114 25H144" stroke={color} strokeWidth="0.85" strokeOpacity="0.6" />
        <path d="M50 32L60 16L70 32L80 12L90 32L100 16L110 32" stroke={color} strokeWidth="1.1" />
        <circle cx="80" cy="34" r="2" fill={color} />
      </svg>
    );
  }

  if (motif === "minang-gonjong") {
    return (
      <svg viewBox="0 0 160 52" fill="none" className={className} aria-hidden="true">
        <path d="M16 38H50M110 38H144" stroke={color} strokeWidth="0.85" strokeOpacity="0.55" />
        <path d="M52 38C56 26 54 15 48 9C59 17 65 25 70 28C74 22 78 14 80 7C82 14 86 22 90 28C95 25 101 17 112 9C106 15 104 26 108 38H52Z" stroke={color} strokeWidth="1.1" />
        <circle cx="80" cy="27" r="2.2" fill={color} />
      </svg>
    );
  }

  if (motif === "sunda-siger") {
    return (
      <svg viewBox="0 0 160 50" fill="none" className={className} aria-hidden="true">
        <path d="M18 32H54M106 32H142" stroke={color} strokeWidth="0.85" strokeOpacity="0.55" />
        <path d="M80 9C75 18 67 24 58 27C62 34 70 38 80 38C90 38 98 34 102 27C93 24 85 18 80 9Z" stroke={color} strokeWidth="1.1" />
        <path d="M80 15C77 21 72 25 66 28C70 32 75 34 80 34C85 34 90 32 94 28C88 25 83 21 80 15Z" stroke={color} strokeWidth="0.75" strokeOpacity="0.65" />
        <circle cx="80" cy="27" r="2" fill={color} />
      </svg>
    );
  }

  if (motif === "bali-padma") {
    return (
      <svg viewBox="0 0 160 52" fill="none" className={className} aria-hidden="true">
        <path d="M16 34H54M106 34H144" stroke={color} strokeWidth="0.85" strokeOpacity="0.55" />
        <path d="M80 10C75 18 74 26 80 34C86 26 85 18 80 10Z" stroke={color} strokeWidth="1.1" />
        <path d="M80 34C70 30 62 24 58 17C66 19 73 24 80 34Z" stroke={color} strokeWidth="1" />
        <path d="M80 34C90 30 98 24 102 17C94 19 87 24 80 34Z" stroke={color} strokeWidth="1" />
        <circle cx="80" cy="36" r="2" fill={color} />
      </svg>
    );
  }

  if (motif === "bugis-phinisi") {
    return (
      <svg viewBox="0 0 160 52" fill="none" className={className} aria-hidden="true">
        <path d="M18 36H142" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
        <path d="M64 36L80 10L80 36Z" stroke={color} strokeWidth="1.1" />
        <path d="M84 36L84 15L100 36Z" stroke={color} strokeWidth="1" strokeOpacity="0.85" />
        <path d="M56 36C64 42 96 42 104 36" stroke={color} strokeWidth="1" />
      </svg>
    );
  }

  if (motif === "papua-cendrawasih") {
    return (
      <svg viewBox="0 0 160 52" fill="none" className={className} aria-hidden="true">
        <path d="M16 26H52M108 26H144" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
        <path d="M80 8L93 26L80 44L67 26L80 8Z" stroke={color} strokeWidth="1.1" />
        <path d="M57 18L67 26L57 34M103 18L93 26L103 34" stroke={color} strokeWidth="1" />
        <circle cx="80" cy="26" r="2.4" fill={color} />
      </svg>
    );
  }

  if (motif === "botanical") {
    return (
      <svg viewBox="0 0 160 48" fill="none" className={className} aria-hidden="true">
        <path d="M18 28C42 28 58 20 80 20C102 20 118 28 142 28" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" />
        <path d="M80 20C76 11 70 7 63 8C65 15 71 20 80 20Z" stroke={color} strokeWidth="1" />
        <path d="M80 20C84 11 90 7 97 8C95 15 89 20 80 20Z" stroke={color} strokeWidth="1" />
        <circle cx="80" cy="20" r="2" fill={color} />
      </svg>
    );
  }

  if (motif === "art-deco") {
    return (
      <svg viewBox="0 0 180 44" fill="none" className={className} aria-hidden="true">
        <path d="M14 22H68M112 22H166" stroke={color} strokeWidth="0.85" strokeOpacity="0.65" />
        <path d="M90 6L104 22L90 38L76 22L90 6Z" stroke={color} strokeWidth="1.1" />
        <path d="M90 12L98 22L90 32L82 22L90 12Z" stroke={color} strokeWidth="0.75" strokeOpacity="0.7" />
        <circle cx="90" cy="22" r="2.2" fill={color} />
      </svg>
    );
  }

  // classic-crest
  return (
    <svg viewBox="0 0 160 48" fill="none" className={className} aria-hidden="true">
      <path d="M16 24H58M102 24H144" stroke={color} strokeWidth="0.85" strokeOpacity="0.55" />
      <ellipse cx="80" cy="24" rx="16" ry="13" stroke={color} strokeWidth="1" />
      <ellipse cx="80" cy="24" rx="11" ry="8.5" stroke={color} strokeWidth="0.7" strokeOpacity="0.6" />
      <circle cx="80" cy="24" r="2" fill={color} />
    </svg>
  );
}

export function WaxSealButton({
  monogram,
  bg,
  textColor,
  label = "Buka Undangan",
  onClick,
  size = "lg",
}: {
  monogram: string;
  bg: string;
  textColor: string;
  label?: string;
  onClick?: () => void;
  size?: "md" | "lg";
}) {
  const dim = size === "lg" ? "w-28 h-28" : "w-20 h-20";
  const fontSize = size === "lg" ? "text-xl" : "text-sm";

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ scale: 1.05, rotate: -2 }}
        whileTap={{ scale: 0.94 }}
        aria-label={label}
        className={`relative ${dim} flex items-center justify-center cursor-pointer group focus:outline-none`}
      >
        <svg
          viewBox="0 0 120 120"
          className="absolute inset-0 w-full h-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)]"
        >
          <path
            d="M60 4C71 3 82 8 92 14C102 21 112 31 114 44C116 57 115 70 109 82C103 94 93 105 80 110C67 115 53 116 40 111C27 106 16 97 10 85C4 72 3 58 6 45C9 32 16 19 28 12C39 6 49 5 60 4Z"
            fill={bg}
          />
          <circle cx="60" cy="60" r="41" fill="none" stroke={textColor} strokeOpacity="0.32" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="36" fill="none" stroke={textColor} strokeOpacity="0.18" strokeWidth="0.7" strokeDasharray="2 3" />
        </svg>

        <span
          className={`relative z-10 font-serif italic tracking-[0.08em] ${fontSize} select-none transition-transform duration-300 group-hover:scale-105`}
          style={{ color: textColor }}
        >
          {monogram}
        </span>

        <span
          className="absolute inset-1 rounded-full animate-ping opacity-20 pointer-events-none"
          style={{ border: `1px solid ${bg}` }}
        />
      </motion.button>
      {label && (
        <span className="text-[11px] uppercase tracking-[0.28em] font-medium opacity-80">
          {label}
        </span>
      )}
    </div>
  );
}
