"use client";

import React, { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const ZERO_TIME: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export function Countdown({
  targetIso,
  accentColor,
  borderColor,
  mutedColor,
}: {
  targetIso: string;
  accentColor: string;
  borderColor: string;
  mutedColor: string;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(ZERO_TIME);

  useEffect(() => {
    const sync = () => setTimeLeft(calculateTimeLeft(targetIso));
    const initTimer = window.setTimeout(sync, 0);
    const id = window.setInterval(sync, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(id);
    };
  }, [targetIso]);

  const units = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div
      className="grid grid-cols-4 divide-x border-y py-6 md:py-8"
      style={{ borderColor }}
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center px-2"
          style={{ borderColor }}
        >
          <span
            className="font-serif text-3xl sm:text-5xl font-light tracking-tight tabular-nums"
            style={{ color: accentColor }}
          >
            {String(unit.value).padStart(2, "0")}
          </span>
          <span
            className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.24em]"
            style={{ color: mutedColor }}
          >
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
